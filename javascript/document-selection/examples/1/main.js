// IE11 の document.selection.createRange() による選択取得と書き換えの例。
// Chromium ベースの Edge では document.selection が存在しないため動作しない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')

btn.attachEvent('onclick', function () {
  // document.selection は IHTMLSelectionObject を返す。
  var range = document.selection.createRange()

  // 選択テキストは range.text、選択範囲の HTML は range.htmlText。
  var selected = range.text
  if (!selected) {
    log.innerText = 'no selection'
    return
  }

  log.innerText = 'selected: ' + selected

  // pasteHTML で選択範囲を HTML に差し替える (IE 独自の TextRange メソッド)。
  range.pasteHTML('<mark>' + selected + '</mark>')
})
