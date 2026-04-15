// IE11 の setExpression / getExpression / removeExpression で、
// 要素の width をビューポートに連動させる例。
// Chromium ベースの Edge では setExpression 自体が存在しないため動作しない。

var box = document.getElementById('box')
var detach = document.getElementById('detach')

// width を "body の半分" に動的バインド。IE が適宜再評価する。
box.style.setExpression('width', 'document.body.clientWidth / 2 + "px"', 'JScript')

// 登録済みの式文字列を取得できる。
var current = box.style.getExpression('width')
box.innerText = 'expression = ' + current

detach.attachEvent('onclick', function () {
  // 解除。以降、幅は直近に計算された値で固定される。
  box.style.removeExpression('width')
  box.innerText = 'expression removed'
})
