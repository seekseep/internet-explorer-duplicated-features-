// examples/1 と同じ挙動を標準 API の addEventListener / removeEventListener で実装した例。

const btn = document.getElementById('btn')
const log = document.getElementById('log')
let count = 0

function onClick(ev) {
  // addEventListener では this が登録先要素、Event は第一引数で渡る。
  count += 1
  log.textContent = `clicked ${count} times (target=${ev.target.id})`

  if (count >= 3) {
    btn.removeEventListener('click', onClick)
    log.textContent += ' — handler removed'
  }

  ev.preventDefault()
}

// イベント名は "on" プレフィックスなし。第 3 引数でキャプチャ / once / passive / signal を指定できる。
btn.addEventListener('click', onClick)
