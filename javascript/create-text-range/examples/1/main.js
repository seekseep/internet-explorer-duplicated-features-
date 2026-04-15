// IE11 の createTextRange / TextRange によるテキスト選択の例。
// Chromium ベースの Edge では createTextRange が存在しないため動作しない。

var target = document.getElementById('target')
var btn = document.getElementById('btn')
var log = document.getElementById('log')

btn.attachEvent('onclick', function () {
  // body / p などの要素から TextRange を生成する。
  // TextRange は要素内のテキスト位置をエッジ単位で保持する可変レンジ。
  var range = target.createTextRange()

  // findText でレンジ内から文字列を検索。見つかればレンジが一致部分に縮む。
  if (range.findText('Lorem')) {
    // select でユーザー選択に反映 (ハイライト表示される)。
    range.select()
    log.innerText = 'selected: "' + range.text + '"'
  } else {
    log.innerText = 'not found'
  }
})
