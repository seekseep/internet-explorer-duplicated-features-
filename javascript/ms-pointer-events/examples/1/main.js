// IE10 / IE11 の MSPointer* イベントで簡易お絵描きを行う例。
// Chromium ベースの Edge では MSPointerDown などのイベント名・定数が存在しないため動作しない。

var pad = document.getElementById('pad')
var log = document.getElementById('log')
var ctx = pad.getContext('2d')
var drawing = false

function posOf(ev) {
  var rect = pad.getBoundingClientRect()
  return { x: ev.clientX - rect.left, y: ev.clientY - rect.top }
}

function describe(ev) {
  // pointerType は数値定数。MSPOINTER_TYPE_TOUCH / _PEN / _MOUSE のいずれか。
  var kind = 'mouse'
  if (ev.pointerType === ev.MSPOINTER_TYPE_TOUCH) {
    kind = 'touch'
  } else if (ev.pointerType === ev.MSPOINTER_TYPE_PEN) {
    kind = 'pen'
  }
  return kind
}

function onDown(ev) {
  drawing = true
  var p = posOf(ev)
  ctx.beginPath()
  ctx.moveTo(p.x, p.y)
  log.innerText = 'down (' + describe(ev) + ')'
}

function onMove(ev) {
  if (!drawing) return
  var p = posOf(ev)
  ctx.lineTo(p.x, p.y)
  ctx.stroke()
}

function onUp(ev) {
  drawing = false
  log.innerText = 'up (' + describe(ev) + ')'
}

function onOver() {
  pad.style.background = '#eef'
}

function onOut() {
  pad.style.background = '#fafafa'
}

// サポート検出は navigator.msPointerEnabled で行う。
if (window.navigator.msPointerEnabled) {
  pad.addEventListener('MSPointerDown', onDown, false)
  pad.addEventListener('MSPointerMove', onMove, false)
  pad.addEventListener('MSPointerUp', onUp, false)
  pad.addEventListener('MSPointerOver', onOver, false)
  pad.addEventListener('MSPointerOut', onOut, false)
} else {
  log.innerText = 'MSPointer events are not supported in this browser.'
}
