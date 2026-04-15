// IE11 の componentFromPoint により、カーソル位置が要素内のどの領域かを判定する例。
// Chromium ベースの Edge では componentFromPoint が存在しないため動作しない。

var box = document.getElementById('box')
var log = document.getElementById('log')

box.attachEvent('onmousemove', function () {
  var ev = window.event
  // 戻り値: "" (クライアント領域) / "outside" / "scrollbarVThumb" / "scrollbarHThumb" など
  var where = box.componentFromPoint(ev.clientX, ev.clientY)
  log.innerText = 'componentFromPoint = "' + where + '"'
})

box.attachEvent('onmouseleave', function () {
  log.innerText = 'left the box'
})
