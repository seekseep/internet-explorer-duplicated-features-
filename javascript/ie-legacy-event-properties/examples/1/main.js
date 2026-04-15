// IE11 の window.event と srcElement / returnValue / cancelBubble を使った例。
// Chromium ベースの Edge では attachEvent が無く、これらの独自プロパティも
// 新規コードでは使うべきでないため、このまま動かすことはできない。

var link = document.getElementById('link')
var outer = document.getElementById('outer')
var log = document.getElementById('log')
var outerLog = document.getElementById('outer-log')

// 親要素のハンドラ。ここに到達していれば「バブリングが止められていない」ことが分かる。
outer.attachEvent('onclick', function () {
  outerLog.innerText = 'outer received click (bubbled up)'
})

// リンクのハンドラ。window.event 経由でイベントオブジェクトを取得する。
link.attachEvent('onclick', function () {
  var ev = window.event

  // srcElement: 発火元要素 (= link 自身)
  log.innerText = 'clicked srcElement=' + ev.srcElement.id

  // returnValue = false: 既定動作 (リンク遷移) をキャンセル
  ev.returnValue = false

  // cancelBubble = true: 親要素へのバブリングを停止
  ev.cancelBubble = true
})
