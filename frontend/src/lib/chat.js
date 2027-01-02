import { useEffect, useRef, useState } from 'react'
import { api } from '../api.js'

function session(id, title) {
  return { id: String(id), title: title || '新对话', messages: [], lastEventId: 0 }
}

// 历史和 SSE 共用游标。浏览器内部步骤也占用 ID，但只展示需要用户处理的错误。
export function applyEvent(chat, ev, live = true) {
  const id = Number(ev.id) || 0
  if (id && id <= chat.lastEventId) return
  if (id) chat.lastEventId = id
  const content = ev.payload || ''
  const at = Date.parse(ev.at) || Date.now()
  const message = { id, type: ev.type, source: ev.source, at, content }
  const last = chat.messages.at(-1)
  switch (ev.type) {
    case 'browser_preview': {
      if (!/^\d+\/\d+\/\d+$/.test(content)) return
      const [job, epoch, seq] = content.split('/')
      const prev = chat.frame
      if (prev && (BigInt(job) < BigInt(prev.job) ||
        (job === prev.job && (+epoch < +prev.epoch ||
        (epoch === prev.epoch && +seq <= +prev.seq))))) return
      chat.frame = { job, epoch, seq }
      chat.pending = true
      return
    }
    case 'user': {
      // 入队响应和同一条 SSE 可能以任意顺序到达。
      const local = chat.messages.find(m => m.type === 'user' &&
        ((id && m.id === id) || (m.optimistic && ev.source !== 'cron')))
      if (local) {
        Object.assign(local, { id, at, optimistic: false })
        return
      }
      chat.pending = live
      break
    }
    case 'tool_call': {
      chat.pending = live
      if (content === 'browser_close: {}') chat.frame = null
      if (ev.browser) return
      const split = content.indexOf(': ')
      message.name = split < 0 ? content : content.slice(0, split)
      if (split >= 0) message.args = content.slice(split + 2)
      break
    }
    case 'tool_result':
      if (ev.browser && (!content.startsWith('ERROR:') || content.startsWith('ERROR: USER_REQUIRED'))) return
      if (!ev.browser && last?.type === 'tool_call' && last.result === undefined) {
        last.result = content
        last.duration = Math.max(0, at - last.at)
        return
      }
      message.name = ev.browser ? '浏览器' : '工具结果'
      message.result = content
      break
    case 'answer':
    case 'error':
      chat.frame = null
      chat.pending = false
      break
    default:
      return
  }
  chat.messages.push(message)
}

// 把连续的工具调用合并为一组，供前端以堆叠卡片展示。
export function groupMessages(messages) {
  const out = []
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i]
    if (m.type === 'tool_call' || m.type === 'tool_result') {
      const prev = out.at(-1)
      if (prev?.type === 'tools') prev.items.push({ message: m, index: i })
      else out.push({ type: 'tools', startIndex: i, items: [{ message: m, index: i }] })
    } else {
      out.push({ type: 'message', index: i, message: m })
    }
  }
  return out
}

export function useChat() {
  const [sessions, setSessions] = useState([])
  const [activeId, setActiveId] = useState('')
  const active = sessions.find(chat => chat.id === activeId) || null
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const streams = useRef(new Map())
  useEffect(() => () => {
    for (const ctrl of streams.current.values()) ctrl.abort()
    streams.current.clear()
  }, [])

  function fail(error, prefix) {
    if (error.status === 401) location.replace('/login')
    else setNotice(prefix + '：' + error.message)
  }

  useEffect(() => {
    let ignore = false
    api.bots.list().then(bots => {
      if (ignore) return
      const list = (bots || []).map(b => session(b.id, b.name))
      setSessions(list)
    }).catch(e => fail(e, '加载列表失败')).finally(() => setLoading(false))
    return () => { ignore = true }
  }, [])

  // 停止事件不会写进历史。后台任务结束后再断流，避免闲置会话耗尽浏览器连接。
  useEffect(() => {
    for (const [chat, controller] of streams.current) {
      if (chat !== active && !chat.pending) {
        controller.abort()
        streams.current.delete(chat)
      }
    }
    if (!active || streams.current.has(active)) return
    const { id } = active
    const ctrl = new AbortController()
    streams.current.set(active, ctrl)
    async function listen() {
      if (!active.ready) {
        try {
          const history = await api.bots.history(id)
          if (ctrl.signal.aborted) return
          for (const event of history || []) applyEvent(active, event, false)
        } catch (e) {
          if (ctrl.signal.aborted) return
          fail(e, '加载历史失败')
          if (e.status === 401) return
        }
        active.ready = true
        setSessions(list => [...list])
      }
      while (!ctrl.signal.aborted) {
        try {
          await api.stream(id, event => {
            if (ctrl.signal.aborted) return
            applyEvent(active, event)
            setSessions(list => [...list])
          }, ctrl.signal, {
            afterId: active.lastEventId,
            onOpen() {
              if (active.disconnected) {
                active.disconnected = false
                setSessions(list => [...list])
              }
            },
          })
        } catch (e) {
          if (e.status === 401) return fail(e)
        }
        if (ctrl.signal.aborted) return
        active.frame = null
        active.disconnected = true
        setSessions(list => [...list])
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
    }
    listen()
  }, [active, sessions])

  async function create(title) {
    setCreating(true)
    try {
      const { id } = await api.bots.create(title)
      const next = session(id, title)
      next.ready = true
      setSessions(list => [next, ...list])
      setActiveId(next.id)
      setNotice('')
      return next
    } catch (e) {
      if (e.status === 401) fail(e)
      throw e
    } finally {
      setCreating(false)
    }
  }

  async function remove(chat) {
    try {
      await api.bots.remove(chat.id)
    } catch (e) {
      if (e.status !== 404) return fail(e, '删除失败')
    }
    streams.current.get(chat)?.abort()
    streams.current.delete(chat)
    setSessions(list => list.filter(s => s !== chat))
  }

  async function send(text) {
    let chat = active
    if (!chat) {
      try {
        chat = await create(text.slice(0, 20))
      } catch (e) {
        return fail(e, '新建失败')
      }
    }
    const message = { type: 'user', content: text, at: Date.now(), optimistic: true }
    chat.messages.push(message)
    chat.pending = true
    setNotice('')
    setSessions(list => [...list])
    try {
      const res = await api.sendMessage(chat.id, text)
      if (res?.id) {
        message.id = Number(res.id)
        message.optimistic = false
      }
    } catch (e) {
      if (message.optimistic) {
        message.optimistic = false
        message.failed = true
        chat.pending = false
        setSessions(list => [...list])
      }
      fail(e, '发送失败')
    }
  }

  return {
    sessions, active, notice, creating, loading: loading || !!(active && !active.ready),
    create, remove, send,
    select(chat) { setActiveId(chat ? chat.id : ''); setNotice('') },
    stop() { api.bots.stop(active.id).catch(e => fail(e, '停止失败')) },
  }
}
