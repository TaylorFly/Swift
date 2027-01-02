import test from 'node:test'
import assert from 'node:assert/strict'
import { applyEvent, groupMessages } from './chat.js'

test('the send receipt and stream echo produce one user message in either order', () => {
  for (const receiptFirst of [true, false]) {
    const message = { type: 'user', content: 'hello', optimistic: !receiptFirst, id: receiptFirst ? 2 : 0 }
    const chat = { messages: [message], pending: true, lastEventId: 0 }
    applyEvent(chat, { id: 1, type: 'user', source: 'cron', payload: 'scheduled' })
    const echo = { id: 2, type: 'user', payload: 'hello' }
    applyEvent(chat, echo)
    applyEvent(chat, echo)
    assert.equal(chat.messages.length, 2)
    assert.equal(chat.messages[0].id, 2)
    assert.equal(chat.messages[1].source, 'cron')
    assert.equal(chat.messages[0].optimistic, false)
  }
})

test('history and live tools pair across the cursor, replay is ignored', () => {
  const chat = { messages: [], lastEventId: 0 }
  applyEvent(chat, { id: 3, type: 'tool_call', payload: 'read: {"path":"a"}', at: '2026-01-01T00:00:00Z' }, false)
  assert.equal(chat.pending, false)
  applyEvent(chat, { id: 4, type: 'tool_result', payload: 'ok', at: '2026-01-01T00:00:02Z' })
  applyEvent(chat, { id: 5, type: 'tool_call', browser: true, payload: 'browser_open: {}' })
  applyEvent(chat, { id: 4, type: 'tool_result', payload: 'ok' })
  assert.equal(chat.messages.length, 1)
  assert.equal(chat.messages[0].duration, 2000)
  assert.equal(chat.messages[0].name, 'read')
  assert.equal(chat.messages[0].result, 'ok')
  assert.equal(chat.lastEventId, 5)
})

test('preview order uses the full job ID, epoch and sequence, then resets on stop', () => {
  const chat = { messages: [], lastEventId: 0 }
  for (const payload of ['9007199254740993/2/10', '9007199254740992/3/11', '9007199254740993/2/9', 'invalid']) {
    applyEvent(chat, { type: 'browser_preview', payload })
  }
  assert.deepEqual(chat.frame, { job: '9007199254740993', epoch: '2', seq: '10' })
  assert.equal(chat.pending, true)
  applyEvent(chat, { type: 'error', payload: '已停止' })
  assert.equal(chat.frame, null)
  assert.equal(chat.pending, false)
})

test('groupMessages merges consecutive tool calls while preserving order', () => {
  const groups = groupMessages([
    { type: 'user', content: 'hi' },
    { type: 'tool_call', name: 'run_shell', result: 'ok' },
    { type: 'tool_call', name: 'read_file', result: 'data' },
    { type: 'tool_result', name: '浏览器', result: 'ERROR: x' },
    { type: 'answer', content: 'done' },
    { type: 'tool_call', name: 'publish_file', result: 'ok' },
  ])
  assert.equal(groups.length, 4)
  assert.equal(groups[0].type, 'message')
  assert.equal(groups[1].type, 'tools')
  assert.equal(groups[1].startIndex, 1)
  assert.deepEqual(groups[1].items.map(x => x.index), [1, 2, 3])
  assert.equal(groups[2].type, 'message')
  assert.equal(groups[3].type, 'tools')
  assert.equal(groups[3].items.length, 1)
})
