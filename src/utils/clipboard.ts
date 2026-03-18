export const copyRichText = async (html: string): Promise<void> => {
  if (navigator.clipboard && window.ClipboardItem) {
    const blob = new Blob([html], { type: 'text/html' })
    const item = new ClipboardItem({ 'text/html': blob })
    await navigator.clipboard.write([item])
  } else {
    const container = document.createElement('div')
    container.innerHTML = html
    container.style.position = 'fixed'
    container.style.opacity = '0'
    document.body.appendChild(container)

    const range = document.createRange()
    range.selectNode(container)
    window.getSelection()?.removeAllRanges()
    window.getSelection()?.addRange(range)

    document.execCommand('copy')
    window.getSelection()?.removeAllRanges()
    document.body.removeChild(container)
  }
}