// examples/1 と同じ挙動を標準 Pointer Events で実装した例。

const pad = document.getElementById('pad')
const log = document.getElementById('log')
const ctx = pad.getContext('2d')
let drawing = false

function posOf(ev) {
  const rect = pad.getBoundingClientRect()
  return { x: ev.clientX - rect.left, y: ev.clientY - rect.top }
}

function onDown(ev) {
  drawing = true
  const p = posOf(ev)
  ctx.beginPath()
  ctx.moveTo(p.x, p.y)
  // pointerType は 'mouse' | 'pen' | 'touch' の文字列。
  log.textContent = `down (${ev.pointerType})`
}

function onMove(ev) {
  if (!drawing) return
  const p = posOf(ev)
  ctx.lineTo(p.x, p.y)
  ctx.stroke()
}

function onUp(ev) {
  drawing = false
  log.textContent = `up (${ev.pointerType})`
}

function onOver() {
  pad.style.background = '#eef'
}

function onOut() {
  pad.style.background = '#fafafa'
}

// サポート検出は window.PointerEvent の有無で行う。
if ('PointerEvent' in window) {
  pad.addEventListener('pointerdown', onDown)
  pad.addEventListener('pointermove', onMove)
  pad.addEventListener('pointerup', onUp)
  pad.addEventListener('pointerover', onOver)
  pad.addEventListener('pointerout', onOut)
} else {
  log.textContent = 'Pointer events are not supported in this browser.'
}
