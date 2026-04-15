// IE11 の document.execCommand('Print') / ('SaveAs') でブラウザ UI を呼び出す例。
// Chromium ベースの Edge では 'SaveAs' は未実装のため false が返り何も起きない。

var log = document.getElementById('log')
var printBtn = document.getElementById('print')
var saveBtn = document.getElementById('save')

printBtn.attachEvent('onclick', function () {
  // 印刷ダイアログを開く。window.print() とほぼ等価。
  var ok = document.execCommand('Print')
  log.innerText = 'Print: ' + ok
})

saveBtn.attachEvent('onclick', function () {
  // 「名前を付けて保存」ダイアログを開く。
  // 第 2 引数 showUI = true、第 3 引数 value に既定のファイル名を渡す。
  var ok = document.execCommand('SaveAs', true, 'page.html')
  log.innerText = 'SaveAs: ' + ok
})
