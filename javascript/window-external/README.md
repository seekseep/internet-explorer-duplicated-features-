# window.external (AddFavorite / AddSearchProvider)

> IE 独自のブラウザ連携 API。お気に入り追加・検索プロバイダー追加などをスクリプトから呼び出せたが、現行ブラウザには直接の置き換えがない。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE8 以降多くのメソッドが非推奨) |
| Edge (Chromium) | 廃止 / 削除 (`window.external` 自体はダミー実装として残存) |
| 置き換え | 直接相当なし。ブラウザの標準 UI・ユーザー操作に委ねる |

## 概要

`window.external` は IE が提供していたホストアプリケーション連携用オブジェクトで、`AddFavorite` でお気に入り追加ダイアログを表示したり、`AddSearchProvider` で OpenSearch 記述ファイルから検索プロバイダーを登録したり、`AutoCompleteSaveForm` など各種ブラウザ機能をスクリプトから直接呼び出せた。Chromium ベースの Edge では `window.external` オブジェクト自体は互換のために残っているものの、これらのメソッドは実装されておらず、Web コンテンツからブラウザのお気に入り / 検索エンジン登録を直接操作する API は現行仕様には存在しない。

## IE11 での使い方

- `window.external.AddFavorite(URL, Title)` でお気に入り追加ダイアログを開く。ユーザー操作起点でないと silent に失敗
- `window.external.AddSearchProvider(URL)` で OpenSearch 記述ファイルを指定して検索プロバイダー追加ダイアログを開く (IE8 以降 deprecated、IE10 以降は常に `S_OK` を返すだけの no-op)
- `URL` は `http:` / `https:` / `ftp:` のみ許可。`javascript:` や `file:` は Permission Denied
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
window.external.AddFavorite(location.href, document.title)
window.external.AddSearchProvider('https://example.com/opensearch.xml')
```

## 廃止の理由

- Web ページからユーザーのお気に入りや既定検索エンジンを書き換える操作はセキュリティ・プライバシーの観点で問題視され、標準仕様には採用されなかった
- `AddSearchProvider` / `IsSearchProviderInstalled` は IE8 時点で既に deprecated、Windows 10 では削除
- Chromium ベースの Edge は `window.external` の互換スタブのみ残し、`AddFavorite` / `AddSearchProvider` などのメソッドは提供していない
- 同等機能はブラウザ組み込みの UI (Ctrl+D、検索エンジン管理画面、OpenSearch の自動検出など) に集約されている

## 現行標準での置き換え

- お気に入り追加: Web コンテンツから強制的にブックマークを追加する標準 API は存在しない。ユーザーに Ctrl+D / Cmd+D またはアドレスバーの星アイコンを案内するのが現行のベストプラクティス
- 検索プロバイダー登録: `<link rel="search" type="application/opensearchdescription+xml" href="...">` を HTML に埋めておけば、対応ブラウザ (Edge / Chrome / Firefox) が OpenSearch 記述ファイルを自動検出し、ユーザーが「検索エンジンとして追加」する UI を提供する。スクリプトから能動的に追加を促す API はない
- コード例: [`examples/2/`](examples/2/)

```html
<!-- 抜粋 (フルコードは examples/2/index.html) -->
<link
  rel="search"
  type="application/opensearchdescription+xml"
  title="Example Search"
  href="opensearch.xml"
/>
```

## 移行ノート

- 「ボタンを押したらブックマークされる」「ボタンを押したら検索エンジンが追加される」といった能動的な UX は現行 Web では実現できない。ユーザーに対する案内 (ショートカットの説明、アドレスバー操作のガイド) に振り替える
- 検索プロバイダー登録は OpenSearch 記述ファイルを配信した上で `<link rel="search">` を設置する宣言的方式に置き換える。Edge (Chromium) は設定画面の「アドレスバーと検索」→「検索エンジンの管理」から手動で追加可能
- `window.external` は Edge 上にもダミーとして存在するが、`typeof window.external.AddFavorite === 'function'` のような判定は通っても実体は動かないことがある。既存コードはフィーチャーディテクトではなくブラウザ判定で経路を分けるか、単純に削除する
- 業務系イントラで `window.external` 経由の COM ホスト連携に依存していた場合、WebView2 やネイティブアプリ側での再実装が必要になる

## 参考

- Microsoft Learn (previous-versions): [External Object](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ms535246(v=vs.85))
- Microsoft Learn (previous-versions): [`AddFavorite` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa744110(v=vs.85))
- Microsoft Learn (previous-versions): [`AddSearchProvider` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa744112(v=vs.85))
