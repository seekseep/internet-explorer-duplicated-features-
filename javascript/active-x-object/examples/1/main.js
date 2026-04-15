// IE11 で ActiveXObject を使って XHR を生成するクラシックな書き方。
// window.XMLHttpRequest が無い古い IE でも動くようにフォールバックを書き分けていた。
// Chromium ベースの Edge では ActiveXObject 自体が存在しないため動作しない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')

function createXHR() {
  if (window.XMLHttpRequest) {
    return new XMLHttpRequest()
  }
  // IE6 以前向けのフォールバック。ProgID の候補を順に試す。
  var progIds = ['Msxml2.XMLHTTP.6.0', 'Msxml2.XMLHTTP.3.0', 'Msxml2.XMLHTTP', 'Microsoft.XMLHTTP']
  for (var i = 0; i < progIds.length; i++) {
    try {
      return new ActiveXObject(progIds[i])
    } catch (e) {
      // 次の候補へ
    }
  }
  throw new Error('XHR is not available')
}

btn.attachEvent('onclick', function () {
  var xhr = createXHR()
  xhr.open('GET', 'data.json', true)
  xhr.onreadystatechange = function () {
    if (xhr.readyState !== 4) return
    if (xhr.status === 200) {
      log.innerText = 'status=' + xhr.status + '\n' + xhr.responseText
    } else {
      log.innerText = 'error: status=' + xhr.status
    }
  }
  xhr.send()
})
