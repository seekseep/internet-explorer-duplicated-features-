// IE11 の element.setCapture() / document.releaseCapture() を使って
// つまみをドラッグしている間、トラックの外に出てもマウスイベントを受け取り続ける例。
// Chromium ベースの Edge では setCapture が存在しないため動作しない。

var track = document.getElementById('track')
var thumb = document.getElementById('thumb')
var log = document.getElementById('log')
var dragging = false

function updateFromClientX(clientX) {
  var rect = track.getBoundingClientRect()
  var max = rect.width - thumb.offsetWidth
  var x = clientX - rect.left - thumb.offsetWidth / 2
  if (x < 0) x = 0
  if (x > max) x = max
  thumb.style.left = x + 'px'
  log.innerText = 'value: ' + Math.round((x / max) * 100)
}

function onMouseDown() {
  dragging = true
  // これ以降のマウスイベントを thumb に強制的に送る。
  thumb.setCapture()
  // attachEvent で onmousemove / onmouseup を登録 (IE 独自 API)。
  thumb.attachEvent('onmousemove', onMouseMove)
  thumb.attachEvent('onmouseup', onMouseUp)
  thumb.attachEvent('onlosecapture', onLoseCapture)
}

function onMouseMove() {
  if (!dragging) return
  updateFromClientX(window.event.clientX)
}

function onMouseUp() {
  dragging = false
  // キャプチャは document 側のメソッドで解除する (要素側ではない)。
  document.releaseCapture()
}

function onLoseCapture() {
  // IE ではクリック毎に自動で losecapture が発火するため、明示的に後片付けする。
  dragging = false
  thumb.detachEvent('onmousemove', onMouseMove)
  thumb.detachEvent('onmouseup', onMouseUp)
  thumb.detachEvent('onlosecapture', onLoseCapture)
}

thumb.attachEvent('onmousedown', onMouseDown)
