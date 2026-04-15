// examples/1 と同じユースケースを標準 Selection / Range API で実装した例。
// window.getSelection() + Range.deleteContents() / insertNode() で置き換える。

const btn = document.getElementById('btn')
const log = document.getElementById('log')

btn.addEventListener('click', () => {
  // document.selection.createRange() → window.getSelection() + getRangeAt(0)
  const selection = window.getSelection()
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
    log.textContent = 'no selection'
    return
  }

  const range = selection.getRangeAt(0)
  const selected = range.toString()
  log.textContent = `selected: ${selected}`

  // range.pasteHTML('<mark>...</mark>') 相当の置換。
  // 標準 Range には pasteHTML がないので、mark 要素を自前で作って差し替える。
  const mark = document.createElement('mark')
  range.surroundContents(mark)

  // 置換後は選択を外しておく (任意)。
  selection.removeAllRanges()
})
