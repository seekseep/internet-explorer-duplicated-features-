// IE11 の attachEvent / detachEvent によるイベント登録例。
// Chromium ベースの Edge では attachEvent が存在しないため動作しない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')
var count = 0

function onClick() {
  // attachEvent ではハンドラの this が window を指す。
  // Event オブジェクトは引数ではなく window.event から取得する。
  var ev = window.event
  count += 1
  log.innerText = 'clicked ' + count + ' times (target=' + ev.srcElement.id + ')'

  if (count >= 3) {
    btn.detachEvent('onclick', onClick)
    log.innerText += ' — handler detached'
  }

  // 既定動作をキャンセルしたい場合は returnValue = false。
  ev.returnValue = false
}

// イベント名は "on" プレフィックス付き。キャプチャフェーズは扱えない。
btn.attachEvent('onclick', onClick)
