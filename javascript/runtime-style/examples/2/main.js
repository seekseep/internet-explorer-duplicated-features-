// examples/1 と同じ挙動を標準 API (element.style) で実装した例。
// 元のインライン値を退避して解除時に復元する。

const box = document.getElementById('box')
const toggle = document.getElementById('toggle')

// 書き込む前のインライン値を保持しておく (無ければ空文字)。
const original = {
  backgroundColor: box.style.backgroundColor,
  color: box.style.color,
}

let highlighted = false

function setHighlight(on) {
  if (on) {
    box.style.backgroundColor = '#f66'
    box.style.color = '#fff'
  } else {
    // 元のインライン値に戻す。スタイルシート側の !important に負ける場合は
    // box.style.setProperty('background-color', '#f66', 'important') を使う。
    box.style.backgroundColor = original.backgroundColor
    box.style.color = original.color
  }
}

toggle.addEventListener('click', () => {
  highlighted = !highlighted
  setHighlight(highlighted)
})
