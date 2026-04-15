// examples/1 と同じスライダーを、標準 Pointer Events の
// setPointerCapture / releasePointerCapture で実装した例。

const track = document.getElementById('track')
const thumb = document.getElementById('thumb')
const log = document.getElementById('log')
let activePointerId = null

function updateFromClientX(clientX) {
  const rect = track.getBoundingClientRect()
  const max = rect.width - thumb.offsetWidth
  let x = clientX - rect.left - thumb.offsetWidth / 2
  if (x < 0) x = 0
  if (x > max) x = max
  thumb.style.left = `${x}px`
  log.textContent = `value: ${Math.round((x / max) * 100)}`
}

thumb.addEventListener('pointerdown', (ev) => {
  activePointerId = ev.pointerId
  // これ以降、この pointerId のイベントは thumb にルーティングされる。
  thumb.setPointerCapture(ev.pointerId)
})

thumb.addEventListener('pointermove', (ev) => {
  if (ev.pointerId !== activePointerId) return
  updateFromClientX(ev.clientX)
})

thumb.addEventListener('pointerup', (ev) => {
  if (ev.pointerId !== activePointerId) return
  // pointerup / pointercancel では自動解放されるが、明示しても問題ない。
  thumb.releasePointerCapture(ev.pointerId)
})

thumb.addEventListener('lostpointercapture', (ev) => {
  if (ev.pointerId === activePointerId) {
    activePointerId = null
  }
})
