// IE11 の window.external によるブラウザ連携呼び出し例。
// AddFavorite / AddSearchProvider は IE 独自 API で、
// Chromium ベースの Edge では実装されていないため動作しない。

var favBtn = document.getElementById('fav')
var searchBtn = document.getElementById('search')
var log = document.getElementById('log')

favBtn.onclick = function () {
  try {
    // ユーザー操作起点で呼び出す必要がある。
    // file:// や javascript: の URL では Permission Denied になる。
    window.external.AddFavorite(location.href, document.title)
    log.innerText = 'お気に入り追加ダイアログを開きました'
  } catch (e) {
    log.innerText = 'AddFavorite に失敗しました: ' + e.message
  }
}

searchBtn.onclick = function () {
  try {
    // OpenSearch 記述ファイルの URL を渡すと、検索プロバイダー追加ダイアログが開く。
    // IE8 以降は deprecated、IE10 以降は常に S_OK を返すだけで実効果はない。
    window.external.AddSearchProvider('https://example.com/opensearch.xml')
    log.innerText = '検索プロバイダー追加を要求しました'
  } catch (e) {
    log.innerText = 'AddSearchProvider に失敗しました: ' + e.message
  }
}
