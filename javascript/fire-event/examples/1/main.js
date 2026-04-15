// IE11 の fireEvent による合成イベント発火の例。
// Chromium ベースの Edge では fireEvent / createEventObject とも未実装で動作しない。

var fire = document.getElementById('fire')
var target = document.getElementById('target')
var log = document.getElementById('log')

// ターゲット要素で click を受ける (attachEvent で登録)。
target.attachEvent('onclick', function () {
  var ev = window.event
  // createEventObject 経由で載せた独自プロパティもそのまま参照できる。
  var detail = ev.detail || '(no detail)'
  log.innerText = 'target received click: ' + detail
})

// ボタンを押すと fireEvent で target に click を擬似発火する。
fire.attachEvent('onclick', function () {
  var evObj = document.createEventObject()
  evObj.detail = 'hello from fireEvent'
  // "on" プレフィックス付きのイベント名を渡す。
  var notCanceled = target.fireEvent('onclick', evObj)
  if (!notCanceled) {
    log.innerText += ' (canceled)'
  }
})
