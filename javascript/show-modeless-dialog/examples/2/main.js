// examples/1 と同じユースケース (モードレスなカラーパレット) を
// 標準 API の <dialog> 要素と HTMLDialogElement.show() で実装した例。

const openBtn = document.getElementById('open')
const closeBtn = document.getElementById('close')
const log = document.getElementById('log')
const palette = document.getElementById('palette')

// show() は showModal() と違い top layer に乗らず、背景の操作をブロックしない。
// showModelessDialog と同じくモードレスな UI として振る舞う。
openBtn.addEventListener('click', () => {
  if (!palette.open) {
    palette.show()
  }
})

closeBtn.addEventListener('click', () => {
  if (palette.open) {
    palette.close()
  }
})

// 同一ドキュメントなので dialogArguments の代わりに普通の DOM イベントで通知できる。
palette.addEventListener('click', (ev) => {
  const color = ev.target.dataset.color
  if (!color) return
  document.body.style.backgroundColor = color
  log.textContent = `選択色: ${color}`
})
