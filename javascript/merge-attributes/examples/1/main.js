// IE11 の mergeAttributes による属性コピー例。
// Chromium ベースの Edge では mergeAttributes が存在しないため動作しない。

var convertBtn = document.getElementById('convert')
var log = document.getElementById('log')

convertBtn.attachEvent('onclick', function () {
  var oldEl = document.getElementById('old')
  if (!oldEl) return

  var newEl = document.createElement('button')
  newEl.innerHTML = oldEl.innerHTML

  // src (oldEl) の属性・インラインハンドラを dest (newEl) に一括でコピーする。
  newEl.mergeAttributes(oldEl)

  oldEl.parentNode.replaceChild(newEl, oldEl)

  log.innerText =
    'id=' +
    newEl.id +
    ' class=' +
    newEl.className +
    ' title=' +
    newEl.title +
    ' data-role=' +
    newEl.getAttribute('data-role')
})
