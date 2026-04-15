// IE11 の swapNode によるノード入れ替え例。
// Chromium ベースの Edge では swapNode が存在しないため動作しない。

var swapAbBtn = document.getElementById('swap-ab')
var swapAcBtn = document.getElementById('swap-ac')

swapAbBtn.attachEvent('onclick', function () {
  var a = document.getElementById('a')
  var b = document.getElementById('b')
  // 1 メソッドで a と b の位置を交換する。戻り値は入れ替えられたノード。
  a.swapNode(b)
})

swapAcBtn.attachEvent('onclick', function () {
  var a = document.getElementById('a')
  var c = document.getElementById('c')
  a.swapNode(c)
})
