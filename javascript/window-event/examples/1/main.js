// IE11 の attachEvent + window.event を使ったフォーム送信の抑止例。
// attachEvent で登録したハンドラは Event を引数で受け取らないため、window.event 経由で取得する。
// Chromium ベースの Edge では attachEvent が存在しないためこの組み合わせは動作しない。

var form = document.getElementById('form')
var nameInput = document.getElementById('name')
var log = document.getElementById('log')

function onSubmit() {
  // ハンドラ引数ではなく window.event から現在のイベントを取得する。
  var ev = window.event
  // IE では target の代わりに srcElement。
  log.innerText = 'submit fired from: ' + ev.srcElement.id

  if (!nameInput.value) {
    log.innerText = 'name is required'
    // preventDefault ではなく returnValue = false でデフォルト動作を止める。
    ev.returnValue = false
    // cancelBubble = true で伝播を止める。
    ev.cancelBubble = true
  }
}

form.attachEvent('onsubmit', onSubmit)
