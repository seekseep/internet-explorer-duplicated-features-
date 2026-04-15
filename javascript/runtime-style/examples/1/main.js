// IE11 の runtimeStyle による一時的なスタイル上書き例。
// Chromium ベースの Edge では element.runtimeStyle が undefined なので動作しない。

var box = document.getElementById('box')
var toggle = document.getElementById('toggle')
var highlighted = false

function setHighlight(on) {
  // runtimeStyle はインライン style より強い優先度で反映される。
  // 空文字を代入すると解除され、元の style / CSS に戻る。
  if (on) {
    box.runtimeStyle.backgroundColor = '#f66'
    box.runtimeStyle.color = '#fff'
  } else {
    box.runtimeStyle.backgroundColor = ''
    box.runtimeStyle.color = ''
  }
}

toggle.attachEvent('onclick', function () {
  highlighted = !highlighted
  setHighlight(highlighted)
})
