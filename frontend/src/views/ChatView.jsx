import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { auth } from '../api'
import { groupMessages, useChat } from '../lib/chat'
import { renderMarkdown } from '../lib/markdown'
import { Brand, Icon } from '../components/Brand'
import BrowserPanel from '../components/BrowserPanel'
import ManageDrawer from '../components/ManageDrawer'
import { Button } from '../components/ui/button-clean'
import { TextField } from '../components/ui/text-field-clean'
import { MessageActions } from '../components/ui/message-actions-clean'
import { ThinkingLoader } from '../components/ui/thinking-loader-clean'
import { ToolCallCard, ToolCallGroup } from '../components/ui/tool-call-card-clean'

const ideas = [
  '帮我打开 Hacker News 挑 3 条有意思的新闻',
  '在沙箱里写个 Python 脚本算算今年还剩几天',
  '设个 10 分钟后的提醒，喊我起来活动一下',
]

const capabilities = [
  {
    icon: 'terminal',
    title: '自带 Docker 小黑屋',
    desc: '每个对话都有独立沙箱，写脚本、改文件、跑测试随便折腾，搞炸了也不会波及你的本机。',
  },
  {
    icon: 'browser',
    title: '会自己上网，随时让你抢方向盘',
    desc: '内置云端浏览器，翻文档、点按钮自己来；撞见登录或验证码时，点「接管浏览器」你来过关，完事再交还。',
  },
  {
    icon: 'clock',
    title: '长了记性，还揣着小闹钟',
    desc: '聊多了会悄悄记住你的偏好，也能定一次性或周期任务——到点自动开工，关了网页照样给你办妥。',
  },
  {
    icon: 'search',
    title: '顺手搜全网，拒绝一本正经胡说',
    desc: '拿不准的新鲜事直接联网查，查完再开口，省得你替我二次核对。',
  },
]

const date = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'short', timeStyle: 'short' })

function Overview({ hasSessions, disabled, onCreate, onPick }) {
  return <section className="overview">
    <img src="/favicon.svg" alt="" width="48" height="48" />
    <h2>嗨，我是 Swift</h2>
    <p className="lead">
      不只是陪聊的对话框——我自带代码沙箱、云端浏览器，还长了记性和小闹钟，随时准备替你跑腿。
    </p>
    <div className="cap-grid">
      {capabilities.map(cap => <article key={cap.title} className="cap-card">
        <div className="cap-head"><Icon name={cap.icon} /><h3>{cap.title}</h3></div>
        <p>{cap.desc}</p>
      </article>)}
    </div>
    <div className="overview-cta">
      <Button size="lg" icon={<Icon name="plus" />} disabled={disabled} onClick={onCreate}>新建一个对话</Button>
      <p>{hasSessions ? '从左侧挑一位老搭档继续，或者直接在下面发一句话开新坑。' : '还没建对话？点上面按钮，或者直接发一句话，我顺手帮你建好。'}</p>
    </div>
    <div className="welcome-ideas">
      {ideas.map(idea => <button key={idea} disabled={disabled} onClick={() => onPick(idea)}>{idea}<Icon name="arrow" /></button>)}
    </div>
  </section>
}

function toolIcon(name = '') {
  const n = name.toLowerCase()
  if (/shell|bash|exec|cmd|python|run/.test(n)) return <Icon name="terminal" />
  if (/search|web|tavily/.test(n)) return <Icon name="search" />
  if (/browser|浏览器/.test(n)) return <Icon name="browser" />
  if (/remind|cron|task|schedule/.test(n)) return <Icon name="clock" />
  if (/memory|file|read|write|publish|edit|list/.test(n)) return <Icon name="memory" />
  return undefined
}

function toolSummary(args) {
  if (typeof args !== 'string' || !args.trim().startsWith('{')) return undefined
  try {
    const obj = JSON.parse(args)
    for (const k of ['path', 'cmd', 'command', 'query', 'url', 'prompt']) {
      if (typeof obj[k] === 'string' && obj[k].trim()) return obj[k].trim().split('\n')[0]
    }
  } catch { /* 非 JSON 参数不提取摘要 */ }
  return undefined
}

function renderToolCard(m, index, isRunning) {
  const error = m.result?.startsWith('ERROR:')
  const incomplete = m.result === undefined && !isRunning
  return <ToolCallCard key={index} name={m.name} icon={toolIcon(m.name)}
    summary={incomplete ? '暂无结果' : toolSummary(m.args)}
    args={m.args} startedAt={m.at} duration={m.duration} openOnError={false}
    status={error ? 'error' : isRunning ? 'running' : 'success'}
    error={error ? m.result : undefined} result={error ? undefined : m.result} />
}

function Messages({ messages, pending }) {
  const lastAnswer = messages.findLast(m => m.type === 'answer')
  const running = pending && messages.at(-1)?.type === 'tool_call' && messages.at(-1).result === undefined
  const groups = groupMessages(messages)
  return <div className="messages" aria-live="polite">
    {groups.map(entry => {
      if (entry.type === 'tools') {
        const { items, startIndex } = entry
        if (items.length === 1) {
          const { message, index } = items[0]
          return renderToolCard(message, index, running && index === messages.length - 1)
        }
        const activeTool = items.findLast(x => running && x.index === messages.length - 1)?.message.name
        return <ToolCallGroup key={'tools-' + startIndex}
          label={`已调用 ${items.length} 个工具`}
          runningLabel={activeTool ? `正在调用 ${activeTool}（第 ${items.length} 步）…` : '正在调用工具…'}>
          {items.map(({ message, index }) => renderToolCard(message, index, running && index === messages.length - 1))}
        </ToolCallGroup>
      }
      const { message: m, index } = entry
      const time = <time dateTime={new Date(m.at).toISOString()}>{date.format(m.at)}</time>
      if (m.type === 'user') return <article key={index} className="user">
        {m.source === 'cron' && <small>定时任务</small>}
        <p>{m.content}</p>{m.failed && <span role="alert">未发送 · </span>}{time}
      </article>
      if (m.type === 'error') return <div key={index} role="alert">{m.content}</div>
      return <article key={index} data-ui-message="" className="answer">
        <img width="28" height="28" src="/favicon.svg" alt="Agent" />
        <div>
          <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content || '（空回复）') }} />
          <div className="meta">{m === lastAnswer && time}<MessageActions text={m.content} actions={['copy']} label="消息操作" /></div>
        </div>
      </article>
    })}
    {pending && !running && <ThinkingLoader variant="plain" phases={['正在处理']} />}
  </div>
}

export default function ChatView() {
  const { sessions, active, loading, creating, notice, select, create, remove, send, stop } = useChat()
  const [mode, setMode] = useState('')
  const [drawer, setDrawer] = useState('')
  const [open, setOpen] = useState(false)
  const [nameError, setNameError] = useState('')
  const [text, setText] = useState('')
  const dialog = useRef(null)
  const scroll = useRef(null)
  const messages = active?.messages || []
  const pending = active?.pending
  const disabled = loading || creating || pending

  useEffect(() => {
    function esc(e) {
      if (e.key !== 'Escape' || dialog.current.open) return
      if (drawer) setDrawer('')
      else if (open) setOpen(false)
      else if (mode === 'preview' || e.target.closest?.('#browser-panel')) setMode('')
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [drawer, open, mode])

  useLayoutEffect(() => {
    scroll.current.scrollTop = scroll.current.scrollHeight
  }, [active, messages.length, pending])

  useEffect(() => {
    if (!active || (mode === 'preview' && !active.frame)) setMode('')
  }, [active, active?.frame, mode])

  function openCreateDialog() {
    setNameError('')
    dialog.current.querySelector('form').reset()
    dialog.current.showModal()
  }

  async function confirmNew(e) {
    e.preventDefault()
    const name = new FormData(e.currentTarget).get('name').trim()
    if (!name) return setNameError('请输入名称')
    try {
      await create(name)
      setMode('')
      setOpen(false)
      setText('')
      dialog.current.close()
    } catch (err) {
      setNameError(err.message)
    }
  }

  function submit(value) {
    if (disabled || !value.trim()) return
    if (!active) setMode('')
    send(value.trim())
    setText('')
  }

  return <div className="workspace">
    <aside className={'sidebar' + (open ? ' open' : '')}>
      <Brand onHome={() => { select(null); setMode(''); setOpen(false) }} />
      <Button size="lg" icon={<Icon name="plus" />} disabled={loading || creating} onClick={openCreateDialog}>新对话</Button>
      <small>我的对话</small>
      <nav aria-label="会话列表">
        {sessions.map(chat => <div key={chat.id} className={active === chat ? 'selected' : ''}>
          <button className="pick" title={chat.title} aria-current={active === chat} onClick={() => {
            if (active !== chat) {
              select(chat)
              setMode('')
              setText('')
            }
            setOpen(false)
          }}><Icon name="chat" /><span>{chat.title}</span></button>
          <Button variant="ghost" size="sm" aria-label={'删除 ' + chat.title} icon={<Icon name="delete" />} onClick={() => {
            if (!confirm('确定删除「' + chat.title + '」及其聊天记录？')) return
            if (active === chat) setMode('')
            remove(chat)
          }} />
        </div>)}
      </nav>
      <footer><Icon name="user" /><span>{auth.name()}</span>
        <Button variant="ghost" aria-label="退出登录" title="退出登录" icon={<Icon name="logout" />}
          onClick={() => { auth.clear(); location.replace('/login') }} />
      </footer>
    </aside>
    {open && <button className="scrim" aria-label="收起侧栏" onClick={() => setOpen(false)} />}
    <main id="main">
      <header>
        <button className="menu" aria-label="打开侧栏" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></button>
        <h1>{active ? active.title : 'Swift 概览'}</h1>
        <Button className="hdr-icon-mobile" variant="ghost" aria-label="定时任务" title="定时任务" icon={<Icon name="clock" />} onClick={() => setDrawer('tasks')}>定时</Button>
        <Button className="hdr-icon-mobile" variant="ghost" aria-label="长期记忆" title="长期记忆" icon={<Icon name="memory" />} onClick={() => setDrawer('memories')}>记忆</Button>
        {active && !mode && active.frame && <Button variant="ghost" onClick={() => setMode('preview')}>查看浏览器</Button>}
        {active && !mode && <Button className="hdr-icon-mobile" variant="secondary" disabled={loading} aria-label="接管浏览器" title="接管浏览器" icon={<Icon name="browser" />} onClick={() => setMode('control')}>接管浏览器</Button>}
      </header>
      <div className="scroll" ref={scroll}>
        {loading ? <p role="status">正在加载对话…</p> : !active ? (
          <Overview hasSessions={sessions.length > 0} disabled={disabled} onCreate={openCreateDialog} onPick={submit} />
        ) : messages.length ? (
          <Messages key={active.id} messages={messages} pending={pending} />
        ) : (
          <section className="welcome">
            <img src="/favicon.svg" alt="" width="46" height="46" />
            <h2>今天想做什么？</h2>
            <div className="welcome-ideas">
              {ideas.map(idea => <button key={idea} disabled={disabled} onClick={() => submit(idea)}>{idea}<Icon name="arrow" /></button>)}
            </div>
          </section>
        )}
      </div>
      <div className="dock">
        {(notice || active?.disconnected) && <p role="alert">{notice || '连接断开，正在重连…'}</p>}
        <form className="composer" onSubmit={e => { e.preventDefault(); submit(text) }}>
          <textarea aria-label="输入消息" rows={1} placeholder={active ? '给 Agent 发送消息…' : '随便说一句，立即开启一个新对话…'} value={text} disabled={!!disabled}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                submit(text)
              }
            }} />
          {pending ? <Button key="stop" size="lg" aria-label="停止" onClick={stop} icon={<span className="stop" />} />
            : <Button key="send" size="lg" type="submit" disabled={disabled || !text.trim()} aria-label="发送" icon={<Icon name="up" />} />}
        </form>
      </div>
    </main>
    {active && mode && (mode !== 'preview' || active.frame) && <BrowserPanel key={active.id} botId={active.id} mode={mode} setMode={setMode} frame={active.frame} />}
    {drawer && <ManageDrawer tab={drawer} setTab={setDrawer} onClose={() => setDrawer('')} sessions={sessions} activeId={active?.id || ''} />}
    <dialog ref={dialog} aria-labelledby="dialog-title">
      <form onSubmit={confirmNew}>
        <h2 id="dialog-title">新建对话</h2>
        <TextField name="name" required maxLength={64} label="Bot 名称" autoComplete="off" placeholder="例如：Go 助手" error={nameError} />
        <div>
          <Button variant="secondary" disabled={creating} onClick={() => dialog.current.close()}>取消</Button>
          <Button type="submit" loading={creating}>创建</Button>
        </div>
      </form>
    </dialog>
  </div>
}
