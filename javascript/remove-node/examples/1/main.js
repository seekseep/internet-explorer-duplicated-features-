// IE11 の removeNode によるノード削除例。
// Chromium ベースの Edge では removeNode が存在しないため動作しない。

var shallowBtn = document.getElementById('remove-shallow')
var deepBtn = document.getElementById('remove-deep')

shallowBtn.attachEvent('onclick', function () {
  var target = document.getElementById('target')
  if (!target) return
  // 引数 false (省略時) は自分自身だけ削除し、子ノードは親に残す。
  target.removeNode(false)
})

deepBtn.attachEvent('onclick', function () {
  var target = document.getElementById('target')
  if (!target) return
  // 引数 true は子孫ごと削除する。戻り値は取り外されたノード。
  var removed = target.removeNode(true)
  window.event.returnValue = false
  // removed は DOM から切り離されたサブツリーへの参照。
  return removed
})
