// examples/1 の window.external.AddFavorite / AddSearchProvider に相当する
// 処理を現行標準で実現する例。いずれも「スクリプトから直接登録する」
// API はないため、ユーザーに操作を案内する UI に置き換える。

const hint = document.getElementById('bookmark-hint')
const log = document.getElementById('log')

// お気に入り追加: プラットフォームに応じたショートカット案内のみ行える。
const isMac = navigator.platform.toUpperCase().includes('MAC')
hint.textContent = isMac
  ? 'Cmd + D を押すか、アドレスバー右側の星アイコンをクリックしてください。'
  : 'Ctrl + D を押すか、アドレスバー右側の星アイコンをクリックしてください。'

// 検索プロバイダー登録は index.html の <link rel="search"> による宣言的方式。
// JavaScript 側からは状態を確認することも登録を要求することもできない。
log.textContent =
  '検索プロバイダーは <link rel="search"> による自動検出に委ねられます (スクリプトからの追加要求 API は現行仕様に存在しません)。'
