// IE11 で XDomainRequest を使ってクロスオリジン GET を行う例。
// サーバは Access-Control-Allow-Origin: * を返す必要がある。
// Chromium ベースの Edge では XDomainRequest が存在しないため動作しない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')
var ENDPOINT = 'https://example.com/cors/data.json'

btn.attachEvent('onclick', function () {
  if (!window.XDomainRequest) {
    log.innerText = 'XDomainRequest is not available'
    return
  }

  var xdr = new XDomainRequest()

  xdr.onload = function () {
    // XDR は responseText しか持たない。readyState / status は無い。
    log.innerText = 'loaded:\n' + xdr.responseText
  }
  xdr.onerror = function () {
    log.innerText = 'XDR error (CORS NG かネットワークエラー)'
  }
  xdr.ontimeout = function () {
    log.innerText = 'XDR timeout'
  }
  xdr.onprogress = function () {
    // 進捗イベント。responseText が段階的に更新される。
  }

  xdr.timeout = 10000
  // メソッドは GET / POST のみ。任意ヘッダは付けられない。
  xdr.open('GET', ENDPOINT)
  xdr.send()
})
