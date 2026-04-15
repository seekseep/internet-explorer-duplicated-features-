// IE11 の currentStyle を使って、スタイルシートで指定された値を読み取る例。
// Chromium ベースの Edge では element.currentStyle が undefined になるため動作しない。

var box = document.getElementById('box')
var btn = document.getElementById('btn')
var log = document.getElementById('log')

function readStyle() {
  // currentStyle は外部/埋め込み CSS とインラインを合成した値を返す。
  // 返り値は CSS ソースに近い文字列 (例: "#ffcc00", "16px")。
  var cs = box.currentStyle
  var lines = [
    'backgroundColor: ' + cs.backgroundColor,
    'color: ' + cs.color,
    'fontSize: ' + cs.fontSize,
    'width: ' + cs.width,
  ]
  log.innerText = lines.join('\n')
}

btn.attachEvent('onclick', readStyle)
readStyle()
