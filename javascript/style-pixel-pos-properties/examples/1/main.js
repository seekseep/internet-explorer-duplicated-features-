// IE11 の style.pixelLeft / pixelWidth / posLeft / posWidth を使った例。
// Chromium ベースの Edge ではこれらのプロパティが undefined なので動作しない。

var box = document.getElementById('box')
var log = document.getElementById('log')

function dump() {
  // pixel* は常にピクセル整数として読み書き可能。
  // pos*   は style に書いた単位そのままの数値 (ここでは px 指定なので pixel* と同じ数値になる)。
  var lines = [
    'style.left     = ' + box.style.left,
    'style.pixelLeft = ' + box.style.pixelLeft,
    'style.posLeft   = ' + box.style.posLeft,
    'style.pixelWidth = ' + box.style.pixelWidth,
    'style.posWidth   = ' + box.style.posWidth,
  ]
  log.innerText = lines.join('\n')
}

document.getElementById('right').attachEvent('onclick', function () {
  // 書き込みは数値でOK。IE が "Npx" として style.left に反映する。
  box.style.pixelLeft = box.style.pixelLeft + 10
  dump()
})

document.getElementById('grow').attachEvent('onclick', function () {
  box.style.pixelWidth = box.style.pixelWidth + 10
  dump()
})

dump()
