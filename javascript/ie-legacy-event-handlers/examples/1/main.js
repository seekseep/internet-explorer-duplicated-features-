// IE11 の独自ハンドラ (onpropertychange / onresizestart / onresizeend) の例。
// Chromium ベースの Edge ではいずれも発火せず、attachEvent 自体も未実装のため動かない。

var input = document.getElementById('input')
var setBtn = document.getElementById('set')
var log = document.getElementById('log')
var box = document.getElementById('box')
var sizeLog = document.getElementById('size-log')

// onpropertychange: 要素のプロパティ/属性が変わると発火する IE 独自イベント。
input.attachEvent('onpropertychange', function () {
  var ev = window.event
  if (ev.propertyName === 'value') {
    log.innerText = 'value changed to "' + input.value + '"'
  } else {
    log.innerText = 'property "' + ev.propertyName + '" changed'
  }
})

setBtn.attachEvent('onclick', function () {
  // プロパティ代入でも属性書き換えでも onpropertychange が発火する。
  input.value = 'updated'
})

// onresizestart / onresizeend: contentEditable 要素の Control Selection リサイズ境界で発火。
box.attachEvent('onresizestart', function () {
  sizeLog.innerText = 'resize start'
})
box.attachEvent('onresizeend', function () {
  sizeLog.innerText = 'resize end: ' + box.offsetWidth + 'x' + box.offsetHeight
})
