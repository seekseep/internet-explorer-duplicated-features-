# ActiveXObject

> IE 独自のオートメーション生成コンストラクタ。XHR (MSXML) の生成などに使われていたが、現行標準では `fetch()` / `XMLHttpRequest` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (JScript 拡張) |
| Edge (Chromium) | 廃止 / 未実装 |
| 置き換え | `fetch()` / `XMLHttpRequest` |

## 概要

`ActiveXObject` は IE の JScript 拡張として用意されていたグローバルコンストラクタで、COM/Automation サーバを生成して JavaScript から操作するためのものだった。Web 用途で最もよく使われたのが `new ActiveXObject('Microsoft.XMLHTTP')` や `new ActiveXObject('Msxml2.XMLHTTP')` による XHR の取得で、古い IE (IE6 以前) で `XMLHttpRequest` がネイティブに存在しなかった時代のフォールバックとして広く残っていた。Web スコープ外だが `Scripting.FileSystemObject` や `Excel.Application` などローカル COM を呼び出す用途もあり、そちらはそもそもブラウザセキュリティモデルと相容れないため現行ブラウザには存在しない。

## IE11 での使い方

- `new ActiveXObject(progID)` で ProgID 文字列から COM オブジェクトを取得
- XHR 用 ProgID: `Microsoft.XMLHTTP` (MSXML3 以前の互換名) / `Msxml2.XMLHTTP` / `Msxml2.XMLHTTP.6.0` など
- 取得したオブジェクトは `open` / `send` / `onreadystatechange` / `responseText` を持ち、`XMLHttpRequest` と同様に使える
- その他の代表例: `new ActiveXObject('Scripting.FileSystemObject')` でローカルファイル操作、`new ActiveXObject('Excel.Application')` で Excel 起動 (いずれもブラウザのスコープ外、本リポジトリでは扱わない)
- IE7 以降は `XMLHttpRequest` もネイティブで使えるため、互換コードでは `window.XMLHttpRequest ? new XMLHttpRequest() : new ActiveXObject('Microsoft.XMLHTTP')` という切り分けが定番だった
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var xhr = window.XMLHttpRequest ? new XMLHttpRequest() : new ActiveXObject('Microsoft.XMLHTTP')
xhr.open('GET', 'data.json', true)
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4 && xhr.status === 200) {
    // xhr.responseText
  }
}
xhr.send()
```

## 廃止の理由

- `ActiveXObject` は ECMAScript / Web 標準には存在しない、IE (JScript + COM) 固有の仕組み
- 任意の COM コンポーネントを起動できる設計は、Web ブラウザのサンドボックスと根本的に相容れない
- XHR は W3C で `XMLHttpRequest` として標準化され、さらに現行では `fetch()` が Promise ベースの標準 API として位置付けられている
- Chromium ベースの Edge には ActiveX / MSHTML のランタイムが載っておらず、`ActiveXObject` は `undefined`

## 現行標準での置き換え

- XHR 用途: `fetch(url, init)` を第一候補とする。Promise ベースで書け、`Response` を通じて `text()` / `json()` / `blob()` / ストリーム読み取りが可能
- 同期的な書き方を維持したい場合は `XMLHttpRequest` も引き続き利用可能 (ただし非同期で使うのが原則)
- `Scripting.FileSystemObject` 相当はブラウザに存在しない。`<input type="file">` + File API、もしくは File System Access API (対応ブラウザのみ) で限定的な置き換えが可能
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const res = await fetch('data.json')
if (!res.ok) throw new Error(`HTTP ${res.status}`)
const data = await res.json()
```

## 移行ノート

- `new ActiveXObject('Microsoft.XMLHTTP')` / `new ActiveXObject('Msxml2.XMLHTTP')` はそのまま `new XMLHttpRequest()` に置き換えられる。イベント名やメソッド名の差分はほぼない
- `responseText` を期待する既存コードは `fetch().then((r) => r.text())` もしくは `await res.text()` に書き換える
- `readyState` の段階的な監視が必要なければ `fetch()` の方が簡潔
- MSXML 固有の機能 (`responseXML` で得られる `IXMLDOMDocument`、`selectNodes` など) に依存している場合は、`DOMParser` + `document.evaluate` (XPath) への移植が必要
- ローカル COM を操作していたコードはブラウザでは再現不能。Electron 等の別ランタイム、もしくはサーバサイド実装への切り出しを検討する

## 参考

- MDN: [`XMLHttpRequest`](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest)
- MDN: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- Microsoft Learn (previous-versions): [ActiveXObject Object (Windows Scripting - JScript)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/7sw4ddf8(v=vs.84))
- Microsoft Learn (previous-versions): [IXMLHTTPRequest](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/ms759148(v=vs.85))
