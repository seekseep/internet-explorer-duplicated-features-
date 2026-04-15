// examples/1 と同じ挙動を標準 API の window.getComputedStyle で実装した例。

const box = document.getElementById('box')
const btn = document.getElementById('btn')
const log = document.getElementById('log')

function readStyle() {
  // getComputedStyle は解決済みの値を返す (色は rgb(...)、長さは px)。
  // ループや連続アクセスで使う場合はレイアウトコストを避けるため変数に保持する。
  const cs = window.getComputedStyle(box)
  const lines = [
    `backgroundColor: ${cs.backgroundColor}`,
    `color: ${cs.color}`,
    `fontSize: ${cs.fontSize}`,
    `width: ${cs.width}`,
  ]
  log.textContent = lines.join('\n')
}

btn.addEventListener('click', readStyle)
readStyle()
