// IE11 の applyElement による要素ラップ / 内側差し込み例。
// Chromium ベースの Edge では applyElement が存在しないため動作しない。

var wrapBtn = document.getElementById('wrap')
var innerBtn = document.getElementById('inner')

wrapBtn.attachEvent('onclick', function () {
  var target = document.getElementById('target')
  var wrapper = document.createElement('mark')
  // outside: wrapper が target の親として差し込まれ、target をラップする。
  target.applyElement(wrapper, 'outside')
})

innerBtn.attachEvent('onclick', function () {
  var target = document.getElementById('target')
  var inner = document.createElement('span')
  inner.className = 'box'
  // inside: inner が target の直下に入り、既存の子ノードをそのまま引き取る。
  target.applyElement(inner, 'inside')
})
