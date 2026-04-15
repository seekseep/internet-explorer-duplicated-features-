// examples/1 と同じユースケースを dispatchEvent + CustomEvent で実装した例。

const fire = document.getElementById('fire')
const target = document.getElementById('target')
const log = document.getElementById('log')

// ターゲット要素で独自イベント (app:ping) を受ける。
target.addEventListener('app:ping', (ev) => {
  // 独自データは ev.detail から取り出す。
  const detail = ev.detail ?? '(no detail)'
  log.textContent = `target received app:ping: ${detail}`
})

// ボタンを押すと dispatchEvent で target にイベントを擬似発火する。
fire.addEventListener('click', () => {
  const ev = new CustomEvent('app:ping', {
    detail: 'hello from dispatchEvent',
    bubbles: true,
    cancelable: true,
  })
  // "on" プレフィックスなしのイベント名で発火。戻り値は preventDefault されなければ true。
  const notCanceled = target.dispatchEvent(ev)
  if (!notCanceled) {
    log.textContent += ' (canceled)'
  }
})
