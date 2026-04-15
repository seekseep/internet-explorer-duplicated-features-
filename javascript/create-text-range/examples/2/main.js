// examples/1 と同じユースケース (要素内のテキストから "Lorem" を見つけて選択) を
// 標準 API の Range + Selection で実装した例。

const target = document.getElementById('target')
const btn = document.getElementById('btn')
const log = document.getElementById('log')

// TextRange.findText に相当するものは標準 API にないため、
// 対象要素のテキストノードを走査して最初の一致位置を探すヘルパーを書く。
function findTextRange(root, query) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()
  while (node) {
    const index = node.data.indexOf(query)
    if (index >= 0) {
      const range = document.createRange()
      range.setStart(node, index)
      range.setEnd(node, index + query.length)
      return range
    }
    node = walker.nextNode()
  }
  return null
}

btn.addEventListener('click', () => {
  const range = findTextRange(target, 'Lorem')
  if (range) {
    // ユーザー選択に反映する。TextRange.select() の置き換え。
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    log.textContent = `selected: "${range.toString()}"`
  } else {
    log.textContent = 'not found'
  }
})
