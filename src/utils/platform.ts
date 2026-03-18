import Vditor from 'vditor'

export function convertMarkdownToPlatform(markdown: string, platform: string): string {
  const html = Vditor.md2html(markdown)

  switch (platform) {
    case 'wechat':
      return wechatTransform(html)
    case 'xiaohongshu':
      return xiaohongshuTransform(html)
    case 'zhihu':
      return zhihuTransform(html)
    default:
      return html
  }
}

function wechatTransform(html: string): string {
  // 微信公众号特殊处理：添加微信兼容的标签和样式
  return `<section style="font-size: 16px;">${html}</section>`
}

function xiaohongshuTransform(html: string): string {
  // 小红书：提取纯文本，保留emoji
  const temp = document.createElement('div')
  temp.innerHTML = html
  return temp.textContent || temp.innerText || ''
}

function zhihuTransform(html: string): string {
  // 知乎兼容格式
  return html
}