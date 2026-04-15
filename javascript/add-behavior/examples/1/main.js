// IE11 の #default#userData ビヘイビアでメモを永続化する例。
// Chromium ベースの Edge では behavior プロパティ・save/load が動かない。

var STORE_NAME = 'noteStore'
var ATTR_NAME = 'note'

var store = document.getElementById('store')
var note = document.getElementById('note')
var log = document.getElementById('log')

// addBehavior を明示的に使いたい場合は以下のように書ける (CSS 指定済みなら不要)。
// var cookie = store.addBehavior('#default#userData')

function loadNote() {
  // userData ストアをディスクから読み込む。
  store.load(STORE_NAME)
  var saved = store.getAttribute(ATTR_NAME)
  if (saved) {
    note.value = saved
    log.innerText = 'loaded from userData store'
  } else {
    log.innerText = 'userData store is empty'
  }
}

document.getElementById('save').attachEvent('onclick', function () {
  store.setAttribute(ATTR_NAME, note.value)
  store.save(STORE_NAME)
  log.innerText = 'saved to userData store'
})

document.getElementById('clear').attachEvent('onclick', function () {
  store.removeAttribute(ATTR_NAME)
  store.save(STORE_NAME)
  note.value = ''
  log.innerText = 'cleared userData store'
})

loadNote()
