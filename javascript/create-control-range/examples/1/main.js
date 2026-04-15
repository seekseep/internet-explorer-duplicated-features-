// IE11 の createControlRange / ControlRange による複数要素の同時選択の例。
// Chromium ベースの Edge では createControlRange が存在しないため動作しない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')

btn.attachEvent('onclick', function () {
  // body から空の ControlRange コレクションを作る。
  var range = document.body.createControlRange()

  // add でコントロール要素 (img など) を束ねていく。
  range.add(document.getElementById('img1'))
  range.add(document.getElementById('img3'))
  range.add(document.getElementById('img4'))

  // select すると IE 上では各要素の周りに四隅ハンドル付きの選択枠が表示される。
  range.select()

  log.innerText = 'selected count = ' + range.length
})
