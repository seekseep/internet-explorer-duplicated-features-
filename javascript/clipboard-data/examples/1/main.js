// IE11 の window.clipboardData によるクリップボード操作例。
// Chromium ベースの Edge では window.clipboardData が undefined のため動作しない。

var src = document.getElementById('src')
var dst = document.getElementById('dst')
var log = document.getElementById('log')
var copyBtn = document.getElementById('copy')
var pasteBtn = document.getElementById('paste')

copyBtn.attachEvent('onclick', function () {
  // 同期 API。戻り値は成否の boolean。
  // IE は初回呼び出し時にユーザ許可ダイアログを表示する。
  var ok = window.clipboardData.setData('Text', src.value)
  log.innerText = ok ? 'copied: ' + src.value : 'copy denied'
})

pasteBtn.attachEvent('onclick', function () {
  // 同期 API。戻り値は文字列 (拒否時は空文字)。
  var text = window.clipboardData.getData('Text')
  dst.innerText = text
  log.innerText = 'pasted: ' + text
})
