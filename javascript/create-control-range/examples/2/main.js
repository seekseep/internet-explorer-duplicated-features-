// examples/1 と同じユースケース (複数のサムネイルを同時に選択状態にする) を
// 標準 API の範囲で実装した例。ControlRange 相当は標準にないので、
// 選択中の要素集合をアプリ側で Set として持ち、CSS クラスで見た目を付ける。

const gallery = document.getElementById('gallery')
const btn = document.getElementById('btn')
const log = document.getElementById('log')

// 「選択中の要素」を表すアプリ側の状態。ControlRange の代わり。
const selected = new Set()

function setSelected(el, on) {
  if (on) {
    selected.add(el)
    el.classList.add('is-selected')
  } else {
    selected.delete(el)
    el.classList.remove('is-selected')
  }
}

function clearSelection() {
  for (const el of selected) {
    el.classList.remove('is-selected')
  }
  selected.clear()
}

function updateLog() {
  log.textContent = `selected count = ${selected.size}`
}

// クリックで個別トグル。Ctrl/Cmd+Click なら既存選択を維持、素のクリックは単独選択。
gallery.addEventListener('click', (ev) => {
  const el = ev.target.closest('.thumb')
  if (!el) return
  const additive = ev.ctrlKey || ev.metaKey
  if (!additive) {
    const wasSelected = selected.has(el)
    clearSelection()
    if (!wasSelected) setSelected(el, true)
  } else {
    setSelected(el, !selected.has(el))
  }
  updateLog()
})

// ControlRange.add を順に呼んで select() した挙動の置き換え。
btn.addEventListener('click', () => {
  clearSelection()
  for (const id of ['img1', 'img3', 'img4']) {
    setSelected(document.getElementById(id), true)
  }
  updateLog()
})
