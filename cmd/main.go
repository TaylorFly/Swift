package main

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"swift/internal/agent"
	agentbrowser "swift/internal/agent/browser"
	"swift/internal/agent/core"
	"swift/internal/agent/queue"
	"swift/internal/agent/sandbox"
	"swift/internal/bot"
	botbrowser "swift/internal/bot/browser"
	"swift/internal/bot/memory"
	"swift/internal/bot/reminder"
	"swift/internal/cluster"
	"swift/internal/config"
	"swift/internal/router"
	"swift/internal/storage"
	"swift/internal/telegram"
	"swift/internal/user"
	"swift/internal/util"

	"github.com/redis/go-redis/v9"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

func main() {
	slog.SetDefault(slog.New(slog.NewTextHandler(os.Stderr, &slog.HandlerOptions{AddSource: true})))
	if err := run(); err != nil {
		slog.Error("服务异常退出", "err", err)
		os.Exit(1)
	}
	slog.Info("服务已停止")
}

func run() error {
	cfg, err := config.Load()
	if err != nil {
		return err
	}

	rootCtx, stopSignal := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stopSignal()

	// MySQL
	db, err := gorm.Open(mysql.Open(cfg.DatabaseURL), &gorm.Config{})
	if err != nil {
		return err
	}
	slog.Info("数据库连接已建立")

	// Redis
	rdb, err := initRedis(rootCtx, cfg.Redis)
	if err != nil {
		return err
	}
	defer func() {
		if err := rdb.Close(); err != nil {
			slog.Warn("关闭 Redis 连接失败", "err", err)
		}
	}()
	slog.Info("Redis 连接已建立", "addr", cfg.Redis.Addr)

	coord := cluster.NewCoordinator(rdb, cfg.NodeID)

	// OSS
	ossStore, err := initOSS(rootCtx, cfg.OSS)
	if err != nil {
		return err
	}
	slog.Info("OSS 初始化完成", "endpoint", cfg.OSS.Endpoint, "bucket", cfg.OSS.Bucket)

	sandboxMgr := sandbox.NewManager(ossStore, sandbox.Options{
		Image:     cfg.Sandbox.Image,
		BaseDir:   cfg.Sandbox.Dir,
		Runtime:   cfg.Sandbox.Runtime,
		Memory:    cfg.Sandbox.Memory,
		CPUs:      cfg.Sandbox.CPUs,
		PidsLimit: cfg.Sandbox.PidsLimit,
	})
	defer func() {
		if err := sandboxMgr.Close(); err != nil {
			slog.Warn("关闭本地沙箱容器失败", "err", err)
		}
	}()

	bus := core.NewEventBus(rdb)
	ag := agent.NewAgent(&agent.Credential{
		BaseUrl: cfg.OpenAI.BaseURL,
		ApiKey:  cfg.OpenAI.APIKey,
		Model:   cfg.OpenAI.Model,
	})

	jwtMgr, err := util.NewManager(cfg.JWTSecret)
	if err != nil {
		return err
	}

	userRepo := user.NewUserRepository(db)
	userService := user.NewUserService(userRepo, jwtMgr)
	userHandler := user.NewUserHandler(userService)

	botRepo := bot.NewBotRepository(db)
	memoryRepo := memory.NewRepository(db)
	reminderRepo := reminder.NewRepository(db)
	memoryHandler := memory.NewHandler(memory.NewService(memoryRepo))
	reminderHandler := reminder.NewHandler(reminder.NewService(reminderRepo))

	aead, err := config.BrowserStateCipher()
	if err != nil {
		return err
	}
	browserMgr, err := agentbrowser.NewManager(rootCtx, cfg.NodeID, botbrowser.NewProfileStore(db, aead))
	if err != nil {
		return err
	}
	defer browserMgr.Close()

	browsing := botbrowser.NewBrowsing(browserMgr, botbrowser.NewDBStore(db), rdb)
	dispatcher := queue.NewDispatcher(coord)
	botService := bot.NewBotService(botRepo, dispatcher, coord)
	botHandler := bot.NewBotHandler(botService, bus)
	var notifier bot.EventNotifier
	if cfg.Telegram.Token != "" {
		if cfg.Telegram.UserID <= 0 || cfg.Telegram.BotID <= 0 {
			slog.Warn("已设置 TG_BOT_TOKEN 但缺少有效的 TG_USER_ID / TG_BOT_ID，跳过 Telegram 接入")
		} else {
			tgBot := telegram.New(telegram.Config{
				Token:          cfg.Telegram.Token,
				UserID:         cfg.Telegram.UserID,
				BotID:          cfg.Telegram.BotID,
				AllowedChatIDs: cfg.Telegram.AllowedChatIDs,
			}, botService)
			notifier = tgBot
			go tgBot.Run(rootCtx)
		}
	}

	botWorker := bot.NewWorker(
		botRepo, reminderRepo, memoryRepo, ossStore, ag, bus, dispatcher, sandboxMgr, browsing, coord, cfg.TavilySearchAPIKey, notifier,
		cfg.Worker.Concurrency, cfg.Worker.IdleTimeout,
	)

	go func() {
		if err := botWorker.Run(rootCtx); err != nil {
			slog.Error("任务调度器退出", "err", err)
		}
	}()
	coord.SubscribeCancel(rootCtx, dispatcher.Cancel)

	// 唤醒调度器启动订阅后，再向 Redis 注册存活心跳，避免其他节点过早路由唤醒进来
	coord.StartHeartbeat(rootCtx)

	// 定时任务：每 30 秒扫一次 bot_tasks，到点的持久化进 bot_jobs 并唤醒归属节点
	scheduler := reminder.NewScheduler(reminderRepo, dispatcher)
	go scheduler.Run(rootCtx)

	r := router.NewRouter(&router.Deps{
		User:     userHandler,
		Bot:      botHandler,
		Browser:  browsing,
		Reminder: reminderHandler,
		Memory:   memoryHandler,
		Repo:     botRepo,
		Manager:  jwtMgr,
	})

	srv := &http.Server{
		Addr:    cfg.HTTPAddr,
		Handler: r,
		// 退出时取消 SSE 等长连接请求，避免 Shutdown 一直等待。
		BaseContext: func(net.Listener) context.Context { return rootCtx },
	}
	errCh := make(chan error, 1)
	go func() {
		slog.Info("HTTP 服务监听", "addr", cfg.HTTPAddr, "nodeID", cfg.NodeID)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
	}()

	select {
	case err := <-errCh:
		return err
	case <-rootCtx.Done():
		slog.Info("收到退出信号，开始优雅停机")
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := srv.Shutdown(shutdownCtx); err != nil {
			slog.Warn("HTTP 服务优雅关闭失败", "err", err)
		} else {
			slog.Info("HTTP 服务已关闭")
		}
		return nil
	}
}

func initRedis(ctx context.Context, cfg config.RedisConfig) (*redis.Client, error) {
	rdb := redis.NewClient(&redis.Options{
		Addr:     cfg.Addr,
		Password: cfg.Password,
		DB:       cfg.DB,
	})

	pingCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	if err := rdb.Ping(pingCtx).Err(); err != nil {
		_ = rdb.Close()
		return nil, err
	}
	return rdb, nil
}

func initOSS(ctx context.Context, cfg config.OSSConfig) (*storage.OSSStore, error) {
	initCtx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	return storage.NewOSSStore(initCtx, storage.OSSConfig{
		Endpoint:  cfg.Endpoint,
		AccessKey: cfg.AccessKey,
		SecretKey: cfg.SecretKey,
		Bucket:    cfg.Bucket,
		UseSSL:    cfg.UseSSL,
	})
}
