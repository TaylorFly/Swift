package bot

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"swift/internal/agent"
	"swift/internal/agent/core"
	"swift/internal/agent/queue"
	"swift/internal/agent/sandbox"
	"swift/internal/agent/tools"
	botbrowser "swift/internal/bot/browser"
	"swift/internal/bot/memory"
	"swift/internal/bot/reminder"
)

const (
	defaultJobLeaseTTL           = 30 * time.Second
	defaultJobLeaseRenewInterval = 10 * time.Second
	defaultJobLeaseSafetyMargin  = 5 * time.Second
	defaultMaxJobAttempts        = 3
	defaultFallbackScanInterval  = 10 * time.Second
	defaultStalePendingGrace     = 5 * time.Second
	fallbackScanBatchSize        = 50
	routeCheckTimeout            = 5 * time.Second
)

type workerStore interface {
	contextStore
	GetBot(ctx context.Context, botID int64) (*Bot, error)
	AppendHistoryForJob(ctx context.Context, jobID int64, nodeID string, epoch int64, chatHistory *ChatHistory) (bool, error)
	ListHistory(ctx context.Context, botID int64, limit int) ([]ChatHistory, error)
	ClaimNextJob(ctx context.Context, botID int64, nodeID string, leaseTTL time.Duration, maxAttempts int) (*BotJob, error)
	RenewJobLease(ctx context.Context, jobID int64, nodeID string, epoch int64, leaseUntil time.Time) (bool, error)
	FinishJob(ctx context.Context, jobID int64, nodeID string, epoch int64, status string) (bool, error)
	ListActionableBotIDs(ctx context.Context, now, stalePendingBefore time.Time, limit int) ([]int64, error)
}

type botCoordinator interface {
	NodeID() string
	ResolveNode(ctx context.Context, botID int64) (string, error)
	ReleaseBot(ctx context.Context, botID int64) error
}

type workerQueue interface {
	Wake(ctx context.Context, botID int64) error
	Run(ctx context.Context, concurrency int, idleTimeout time.Duration, drain func(context.Context, int64) bool, onIdle func(botID int64)) error
}

type EventNotifier interface {
	Notify(ctx context.Context, botID int64, ev core.ChatEventVO)
}

// Worker 负责唤醒消费、数据库任务抢占与租约续约、兜底扫库恢复、沙箱获取与休眠以及 Agent 执行。
type Worker struct {
	browsing    *botbrowser.Browsing
	reminders   reminder.Store
	memories    memory.Store
	files       tools.FilePublisher
	repo        workerStore
	agent       *agent.Agent
	bus         *core.EventBus
	queue       workerQueue
	sandboxes   *sandbox.Manager
	coord       botCoordinator
	tavilyKey   string
	notifier    EventNotifier
	concurrency int
	idleTimeout time.Duration

	leaseTTL           time.Duration
	leaseRenewInterval time.Duration
	leaseSafetyMargin  time.Duration
	maxJobAttempts     int
	scanInterval       time.Duration
	stalePendingGrace  time.Duration
	runJobFn           func(ctx context.Context, job *BotJob) error
}

func NewWorker(
	repo workerStore,
	reminders reminder.Store,
	memories memory.Store,
	files tools.FilePublisher,
	ag *agent.Agent,
	bus *core.EventBus,
	dispatcher *queue.Dispatcher,
	sandboxes *sandbox.Manager,
	browsing *botbrowser.Browsing,
	coord botCoordinator,
	tavilyKey string,
	notifier EventNotifier,
	concurrency int,
	idleTimeout time.Duration,
) *Worker {
	w := &Worker{
		repo:               repo,
		reminders:          reminders,
		memories:           memories,
		files:              files,
		agent:              ag,
		bus:                bus,
		queue:              dispatcher,
		sandboxes:          sandboxes,
		browsing:           browsing,
		coord:              coord,
		tavilyKey:          tavilyKey,
		notifier:           notifier,
		concurrency:        concurrency,
		idleTimeout:        idleTimeout,
		leaseTTL:           defaultJobLeaseTTL,
		leaseRenewInterval: defaultJobLeaseRenewInterval,
		leaseSafetyMargin:  defaultJobLeaseSafetyMargin,
		maxJobAttempts:     defaultMaxJobAttempts,
		scanInterval:       defaultFallbackScanInterval,
		stalePendingGrace:  defaultStalePendingGrace,
	}
	return w
}

// Run 启动节点唤醒调度器与数据库兜底扫库协程；单个 bot 空闲超时后回调 HibernateBot 归档休眠。
func (w *Worker) Run(ctx context.Context) error {
	runCtx, cancel := context.WithCancel(ctx)
	defer cancel()

	var wg sync.WaitGroup
	wg.Go(func() {
		w.runFallbackScanner(runCtx) // 定时扫库补唤醒遗漏的任务
	})

	// 初始化queue并订阅唤醒频道
	// 两个回调
	// + 收到BotID的唤醒任务的时候，循环调用DrainNextJob消费任务
	// + 某个botID的lane长时间没有任务，调用HibernateBot休眠
	err := w.queue.Run(runCtx, w.concurrency, w.idleTimeout, w.DrainNextJob, w.HibernateBot)
	cancel()
	wg.Wait()
	return err
}

// DrainNextJob 为指定 bot 校验节点归属后，从数据库原子抢占一条任务并执行。
// 返回 true 表示本次确实抢占并处理了一条任务，调用方应继续循环检查该 bot 是否还有下一条待办。
func (w *Worker) DrainNextJob(ctx context.Context, botID int64) bool {
	checkCtx, checkCancel := context.WithTimeout(ctx, routeCheckTimeout)
	owner, err := w.coord.ResolveNode(checkCtx, botID)
	checkCancel()
	if err != nil {
		if ctx.Err() == nil {
			slog.Warn("校验 bot 归属节点失败，跳过本次抢占", "botID", botID, "nodeID", w.coord.NodeID(), "err", err)
		}
		return false
	}
	if owner != w.coord.NodeID() {
		slog.Debug("bot 当前归属其他节点，跳过本机抢占", "botID", botID, "currentNode", w.coord.NodeID(), "ownerNode", owner)
		return false
	}

	claimCtx, claimCancel := context.WithTimeout(ctx, routeCheckTimeout)
	job, err := w.repo.ClaimNextJob(claimCtx, botID, w.coord.NodeID(), w.jobLeaseTTL(), w.jobMaxAttempts())
	claimCancel()
	if err != nil {
		if ctx.Err() == nil {
			slog.Error("抢占数据库 bot 任务失败", "botID", botID, "nodeID", w.coord.NodeID(), "err", err)
		}
		return false
	}
	if job == nil {
		return false
	}

	w.executeJob(ctx, job)
	return true
}

// executeJob 在后台租约续约与本地自杀保护下执行单条任务，结束后携带 epoch 条件更新终态。
func (w *Worker) executeJob(parentCtx context.Context, job *BotJob) {
	// 单条任务十分钟上限
	runCtx, cancel := context.WithTimeout(parentCtx, 10*time.Minute)
	defer cancel()

	var leaseLost atomic.Bool
	markLeaseLost := func() {
		leaseLost.Store(true)
		cancel()
	}
	leaseCtx, stopLease := context.WithCancel(context.Background())
	var leaseWG sync.WaitGroup
	leaseWG.Go(func() {
		// 在后台续租
		w.keepJobLease(leaseCtx, job, markLeaseLost)
	})

	var runErr error
	if w.runJobFn != nil {
		runErr = w.runJobFn(runCtx, job)
	} else {
		runErr = w.runJobBody(runCtx, job, &leaseLost, markLeaseLost)
	}

	stopLease()
	leaseWG.Wait()

	if leaseLost.Load() {
		slog.Warn("任务执行期间租约已失效，跳过终态回写以避免覆盖新节点", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "nodeID", w.coord.NodeID())
		return
	}

	finalStatus := JobStatusDone
	switch {
	case errors.Is(parentCtx.Err(), context.Canceled):
		finalStatus = JobStatusCanceled
	case runErr != nil:
		finalStatus = JobStatusFailed
	}

	finishCtx, finishCancel := context.WithTimeout(context.Background(), 5*time.Second)
	updated, err := w.repo.FinishJob(finishCtx, job.ID, w.coord.NodeID(), job.Epoch, finalStatus)
	finishCancel()
	if err != nil {
		slog.Error("更新 bot 任务终态失败", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "status", finalStatus, "err", err)
		return
	}
	if !updated {
		slog.Warn("更新 bot 任务终态未命中，任务可能已被其他节点接管", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "status", finalStatus)
	}
}

// keepJobLease 周期刷新 bot_jobs.lease_until；若租约被其他节点接管或本地接近过期则主动触发 onLost 中止执行。
func (w *Worker) keepJobLease(ctx context.Context, job *BotJob, onLost func()) {
	ttl := w.jobLeaseTTL()
	interval := w.jobLeaseRenewInterval()
	margin := w.jobLeaseSafetyMargin()

	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	lastOK := time.Now()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			renewCtx, cancel := context.WithTimeout(ctx, routeCheckTimeout)
			ok, err := w.repo.RenewJobLease(renewCtx, job.ID, w.coord.NodeID(), job.Epoch, time.Now().Add(ttl))
			cancel()

			if err == nil && ok {
				lastOK = time.Now()
				continue
			}
			if err == nil && !ok {
				slog.Warn("任务租约已被其他节点接管，主动中止本地执行", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "nodeID", w.coord.NodeID())
				onLost()
				return
			}
			if ctx.Err() != nil {
				return
			}
			slog.Warn("任务租约续约失败", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "err", err)
			if time.Since(lastOK) >= ttl-margin {
				slog.Error("任务租约持续续约失败且临近过期，主动中止本地执行", "jobID", job.ID, "botID", job.BotID, "epoch", job.Epoch, "nodeID", w.coord.NodeID())
				onLost()
				return
			}
		}
	}
}

// runFallbackScanner 周期扫描数据库中滞留的 pending 任务与租约过期的 running 任务，重新路由唤醒存活节点。
func (w *Worker) runFallbackScanner(ctx context.Context) {
	interval := w.fallbackScanInterval()
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	slog.Info("数据库任务兜底扫描器启动", "interval", interval, "nodeID", w.coord.NodeID())

	// 启动后先扫一次，尽快接管宕机节点遗留任务
	w.scanActionableJobs(ctx)

	for {
		select {
		case <-ctx.Done():
			slog.Info("数据库任务兜底扫描器停止", "nodeID", w.coord.NodeID())
			return
		case <-ticker.C:
			w.scanActionableJobs(ctx)
		}
	}
}

func (w *Worker) scanActionableJobs(ctx context.Context) {
	now := time.Now()
	scanCtx, cancel := context.WithTimeout(ctx, routeCheckTimeout)
	botIDs, err := w.repo.ListActionableBotIDs(scanCtx, now, now.Add(-w.jobStalePendingGrace()), fallbackScanBatchSize)
	cancel()
	if err != nil {
		if ctx.Err() == nil {
			slog.Warn("兜底扫描待恢复任务失败", "err", err)
		}
		return
	}
	for _, botID := range botIDs {
		wakeCtx, wakeCancel := context.WithTimeout(ctx, routeCheckTimeout)
		if err := w.queue.Wake(wakeCtx, botID); err != nil && ctx.Err() == nil {
			slog.Warn("兜底唤醒 bot 失败", "botID", botID, "err", err)
		}
		wakeCancel()
	}
}

// runJobBody 执行一条已抢占的 bot 任务（用户消息或定时提醒）。
func (w *Worker) runJobBody(ctx context.Context, job *BotJob, leaseLost *atomic.Bool, onLeaseLost func()) error {
	started := time.Now()
	logger := slog.With("jobID", job.ID, "botID", job.BotID, "userID", job.UserID, "source", job.Source, "epoch", job.Epoch)
	logger.Info("开始执行 bot 任务")

	// 定时任务用户消息按 job_id 幂等落库（带 Fencing Token 校验）：
	// 首次执行或 epoch=1 落库前崩溃后的重试会写入并推送前端；已落库后的故障重试不会重复写入。
	if job.Source == SourceCron {
		row := ChatHistory{BotID: job.BotID, Role: RoleUser, Source: job.Source, Content: job.Content}
		inserted, err := w.repo.AppendHistoryForJob(ctx, job.ID, w.coord.NodeID(), job.Epoch, &row)
		if err != nil {
			if errors.Is(err, ErrJobLeaseLost) {
				logger.Warn("写入定时任务消息时租约已失效，中止本地执行")
				if onLeaseLost != nil {
					onLeaseLost()
				}
			} else {
				logger.Error("保存定时任务消息失败", "err", err)
			}
			return err
		}
		if inserted {
			at := row.CreatedAt
			if at.IsZero() {
				at = time.Now()
			}
			w.emitBus(core.ChatEventVO{
				ID:      row.ID,
				Type:    core.EventUser,
				BotID:   job.BotID,
				Source:  job.Source,
				Payload: displayPayload(core.ChatEvent{Type: core.EventUser, Answer: job.Content, BotID: job.BotID}),
				At:      at,
			})
		}
	}

	userID := job.UserID
	if userID <= 0 {
		if b, err := w.repo.GetBot(ctx, job.BotID); err == nil && b != nil {
			userID = b.UserID
		}
	}

	// 懒加载沙箱工具
	acquireSandbox := func(ctx context.Context) (*sandbox.Docker, error) {
		box, err := w.sandboxes.Acquire(ctx, strconv.FormatInt(job.BotID, 10))
		if err != nil {
			logger.Error("启动沙箱失败", "err", err)
			return nil, errors.New("启动沙箱失败")
		}
		return box, nil
	}
	reg := tools.NewLazySandboxRegistry(acquireSandbox)
	tools.RegisterPublishFile(reg, func(ctx context.Context) (string, error) {
		box, err := acquireSandbox(ctx)
		if err != nil {
			return "", err
		}
		return box.Workspace(), nil
	}, w.files)
	if w.reminders != nil {
		reminder.RegisterTools(w.reminders, userID, job.BotID, reg)
	}
	var instructions string
	browsed := false
	userTask := job.Source == SourceUser && userID > 0
	if userTask {
		if w.memories != nil {
			memory.RegisterChatTools(w.memories, userID, reg)
		}
		if w.browsing != nil {
			sidebar, release := w.browsing.RegisterTools(ctx, userID, job.BotID, job.ID, job.Epoch, reg, w.emitBus)
			defer release()
			instructions = agent.BrowserCapabilities() + sidebar
		}
	}
	tools.RegisterTavily(reg, w.tavilyKey)

	runErr := w.agent.Run(ctx, agent.RunSpec{
		Instructions: instructions,
		BotID:        job.BotID,
		Reg:          reg,
		Memory:       memory.LoadSnapshot(ctx, w.memories, userID),
		Question:     job.Content,
		Store: historyStore{
			repo:        w.repo,
			botID:       job.BotID,
			jobID:       job.ID,
			nodeID:      w.coord.NodeID(),
			epoch:       job.Epoch,
			onLeaseLost: onLeaseLost,
		},
	}, func(ce core.ChatEvent) { //Emit
		if leaseLost != nil && leaseLost.Load() {
			return
		}
		if ce.Type == core.EventError && ctx.Err() != nil {
			ce = core.NewError(errors.New("已停止"), job.BotID)
		}
		if userTask {
			if botbrowser.IsToolEvent(ce) {
				ce = botbrowser.RedactEvent(ce)
				browsed = true
			} else if ce.Type == core.EventAnswer {
				ce.Browser = browsed
			}
		}
		w.publish(ctx, job, ce, leaseLost, onLeaseLost)
	})
	if runErr != nil {
		switch ctx.Err() {
		case context.Canceled:
			logger.Info("bot 对话已取消", "duration", time.Since(started), "err", runErr)
		case context.DeadlineExceeded:
			logger.Warn("bot 对话超时", "duration", time.Since(started), "err", runErr)
		default:
			logger.Error("bot 运行失败", "duration", time.Since(started), "err", runErr)
		}
	} else {
		logger.Info("bot 对话完成", "duration", time.Since(started))
	}

	// 对话结束后整理用户级长期记忆：仅注入宿主侧记忆工具，不进入沙箱，也不在租约失效或取消后写入。如果本轮调用过浏览器工具，则不写入，以免污染
	if !browsed && w.memories != nil && ctx.Err() == nil && (leaseLost == nil || !leaseLost.Load()) && userID > 0 {
		memSnap := memory.LoadSnapshot(ctx, w.memories, userID)
		memReg := memory.NewRefineRegistry(w.memories, userID)
		if err := w.agent.RefineMemory(ctx, memReg, job.BotID, memSnap, w.transcript(ctx, job.BotID)); err != nil {
			if ctx.Err() != nil {
				logger.Debug("整理记忆已中止", "err", err)
			} else {
				logger.Warn("整理记忆失败", "err", err)
			}
		}
	}
	logger.Debug("bot 任务执行结束", "duration", time.Since(started))
	return runErr
}

// HibernateBot 在会话空闲超时后触发：销毁容器、打包上传 OSS、清理本地目录并释放节点映射。
func (w *Worker) HibernateBot(botID int64) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()

	sessionID := strconv.FormatInt(botID, 10)
	if err := w.sandboxes.Hibernate(ctx, sessionID); err != nil {
		slog.Error("休眠 bot 沙箱失败，保留本地目录与路由", "botID", botID, "err", err)
		return
	}
	if err := w.coord.ReleaseBot(ctx, botID); err != nil {
		slog.Warn("释放 bot 节点映射失败", "botID", botID, "err", err)
	}
}

func (w *Worker) emitBus(vo core.ChatEventVO) {
	w.bus.Publish(vo.BotID, vo)
}

// publish 把一次 agent 事件落进 chat_history（携带 Fencing Token）后再推给前端。
// 若租约已失效，拒绝落库、禁止推送 SSE 并触发 onLeaseLost 立即中止本地执行。
func (w *Worker) publish(ctx context.Context, job *BotJob, ev core.ChatEvent, leaseLost *atomic.Bool, onLeaseLost func()) {
	if leaseLost != nil && leaseLost.Load() {
		return
	}

	botID := ev.BotID
	chatHistory := ChatHistory{BotID: botID, Source: SourceUser}
	if job != nil && job.Source != "" {
		chatHistory.Source = job.Source
	}
	vo := core.ChatEventVO{
		Browser: ev.Browser,
		Type:    ev.Type,
		BotID:   ev.BotID,
		Source:  chatHistory.Source,
		Payload: displayPayload(ev),
		At:      time.Now(),
	}

	// EventError不需要写DB
	needPersist := true
	fields := map[string]any{}
	switch ev.Type {
	case core.EventToolCall:
		chatHistory.Role = RoleAssistant
		// 只保留 OpenAI 认的四个键：直接 Marshal ev.ToolCall 会多带 custom/JSON 等字段，回传时可能被拒
		fields["tool_calls"] = []any{map[string]any{
			"id":   ev.ToolCall.ID,
			"type": ev.ToolCall.Type,
			"function": map[string]string{
				"name":      ev.ToolCall.Function.Name,
				"arguments": ev.ToolCall.Function.Arguments,
			},
		}}
	case core.EventToolResult:
		content, callID := core.ToolResultOf(ev.ToolResult)
		if callID == "" {
			slog.Warn("工具结果缺少 tool_call_id，丢弃", "botID", botID, "tool", ev.ToolName)
			return
		}
		chatHistory.Role = RoleTool
		chatHistory.Content = content
		fields["tool_call_id"] = callID
	case core.EventAnswer:
		chatHistory.Role = RoleAssistant
		chatHistory.Content = ev.Answer
	default:
		needPersist = false
	}

	if needPersist && job != nil {
		if ev.Browser {
			fields["browser"] = true
		}
		if len(fields) > 0 {
			payload, err := json.Marshal(fields)
			if err != nil {
				slog.Error("序列化对话事件失败", "botID", botID, "err", err)
				return
			}
			chatHistory.Payload = payload
		}
		inserted, err := w.repo.AppendHistoryForJob(ctx, job.ID, w.coord.NodeID(), job.Epoch, &chatHistory)
		if errors.Is(err, ErrJobLeaseLost) {
			slog.Warn("写入对话历史时任务租约已失效，放弃落库与推送并中止执行", "jobID", job.ID, "botID", botID, "epoch", job.Epoch, "eventType", ev.Type)
			if onLeaseLost != nil {
				onLeaseLost()
			}
			return
		}
		if err != nil {
			slog.Error("追加对话历史失败", "jobID", job.ID, "botID", botID, "epoch", job.Epoch, "eventType", ev.Type, "err", err)
			if ctx.Err() != nil {
				return
			}
		} else if !inserted {
			return
		} else {
			vo.ID = chatHistory.ID
			if !chatHistory.CreatedAt.IsZero() {
				vo.At = chatHistory.CreatedAt
			}
		}
	}

	if leaseLost != nil && leaseLost.Load() {
		return
	}
	w.emitBus(vo)
	if w.notifier != nil && (vo.Type == core.EventAnswer || vo.Type == core.EventError) {
		go func(event core.ChatEventVO) {
			notifyCtx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
			defer cancel()
			w.notifier.Notify(notifyCtx, event.BotID, event)
		}(vo)
	}
}

// transcript 把最近的对话压成纯文本给记忆整理任务。
func (w *Worker) transcript(ctx context.Context, botID int64) string {
	rows, err := w.repo.ListHistory(ctx, botID, 20)
	if err != nil {
		if ctx.Err() != nil {
			slog.Debug("读取记忆整理对话已中止", "botID", botID, "err", err)
		} else {
			slog.Warn("读取记忆整理对话失败", "botID", botID, "err", err)
		}
		return ""
	}
	var b strings.Builder
	for _, row := range rows {
		if botbrowser.IsPayload(row.Payload) || row.Role == RoleSystem || strings.TrimSpace(row.Content) == "" {
			continue
		}
		fmt.Fprintf(&b, "%s: %s\n", row.Role, truncate(row.Content, 500))
	}
	return b.String()
}

func (w *Worker) jobLeaseTTL() time.Duration {
	if w.leaseTTL > 0 {
		return w.leaseTTL
	}
	return defaultJobLeaseTTL
}

func (w *Worker) jobLeaseRenewInterval() time.Duration {
	if w.leaseRenewInterval > 0 {
		return w.leaseRenewInterval
	}
	return defaultJobLeaseRenewInterval
}

func (w *Worker) jobLeaseSafetyMargin() time.Duration {
	if w.leaseSafetyMargin > 0 {
		return w.leaseSafetyMargin
	}
	return defaultJobLeaseSafetyMargin
}

func (w *Worker) jobMaxAttempts() int {
	if w.maxJobAttempts > 0 {
		return w.maxJobAttempts
	}
	return defaultMaxJobAttempts
}

func (w *Worker) fallbackScanInterval() time.Duration {
	if w.scanInterval > 0 {
		return w.scanInterval
	}
	return defaultFallbackScanInterval
}

func (w *Worker) jobStalePendingGrace() time.Duration {
	if w.stalePendingGrace > 0 {
		return w.stalePendingGrace
	}
	return defaultStalePendingGrace
}
