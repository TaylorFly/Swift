// Markdown 渲染：模型输出是不可信内容，parse 完必须过一遍 DOMPurify 再渲染。
// gfm 打开表格/删除线/任务列表；breaks 让单个换行也生效（聊天场景更符合直觉）。
import DOMPurify from 'dompurify'
import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: true,
})

// 只允许常见的排版标签；图片仅放行本站 /files/ 路径，防止外链图片窃取对话上下文。
const PURIFY = {
  ALLOWED_TAGS: [
    'p', 'br', 'hr', 'strong', 'em', 'del', 'code', 'pre', 'blockquote',
    'ul', 'ol', 'li', 'a', 'img', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'span',
  ],
  ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'align'],
}

DOMPurify.addHook('afterSanitizeAttributes', node => {
  if (node.tagName === 'IMG') {
    const src = node.getAttribute('src') || ''
    if (!src.startsWith('/files/')) node.remove()
    else node.setAttribute('loading', 'lazy')
  }
})

export function renderMarkdown(text) {
  const html = DOMPurify.sanitize(marked.parse(text ?? ''), PURIFY)
  // 在浏览器里补 target/rel（DOMPurify 的钩子要全局注册，这里就地改更省事）
  return html.replace(/<a /g, '<a target="_blank" rel="noreferrer noopener" ')
}
