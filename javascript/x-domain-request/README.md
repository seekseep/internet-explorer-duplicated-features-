# XDomainRequest

> IE8 で導入されたクロスドメイン HTTP リクエスト用の独自オブジェクト。現行は CORS に対応した `fetch()` / `XMLHttpRequest` で置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (ただし IE11 edge mode / 標準モードでは非推奨・無効扱い) |
| Edge (Chromium) | 廃止 / 未実装 |
| 置き換え | `fetch(url, { mode: 'cors' })` / CORS 対応の `XMLHttpRequest` |

## 概要

`XDomainRequest` (XDR) は IE8 で導入された、別オリジンのサーバに対して HTTP リクエストを投げるための IE 独自オブジェクト。当時の `XMLHttpRequest` は同一生成元ポリシーを越えられなかったため、XDR が「匿名の簡易 CORS」のような位置付けで用意された。IE10 以降は `XMLHttpRequest` が CORS (W3C XHR Level 2) を直接サポートしたため XDR は役割を終え、IE11 でも互換目的でのみ残っていた。Chromium ベースの Edge には存在しない。

## IE11 での使い方

- `new XDomainRequest()` でインスタンスを作成
- `open(method, url)` → `send(body?)` の流れは XHR に近いが、**メソッドは GET / POST のみ**
- コールバックは `onload` / `onerror` / `ontimeout` / `onprogress` で、`onreadystatechange` や `readyState` は持たない
- `responseText` のみ (バイナリ / XML の取得は不可)、リクエストヘッダのカスタマイズ不可、Cookie / 認証情報は送られない
- 相手サーバは `Access-Control-Allow-Origin: *` (またはリクエスト元の完全一致) を返す必要がある
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var xdr = new XDomainRequest()
xdr.onload = function () {
  log.innerText = xdr.responseText
}
xdr.onerror = function () {
  log.innerText = 'XDR error'
}
xdr.open('GET', 'https://example.com/data.json')
xdr.send()
```

## 廃止の理由

- 本家 `XMLHttpRequest` が CORS に対応したため、独自 API を維持する必要がなくなった
- リクエストヘッダのカスタマイズ不可、GET/POST のみ、Cookie を送らない等、制約が多く互換実装に向かなかった
- Chromium ベースの Edge は IE の MSHTML ランタイムを搭載しておらず、`XDomainRequest` は削除された
- Microsoft 自身も IE11 で XDR を非推奨とし、`XMLHttpRequest` + CORS への移行を案内していた

## 現行標準での置き換え

- `fetch(url, { mode: 'cors' })` で別オリジンへのリクエストを行う。既定で `mode: 'cors'` 相当の挙動になる
- Cookie / 認証情報を送りたい場合は `credentials: 'include'` を明示 (サーバ側は `Access-Control-Allow-Credentials: true` が必要)
- 任意のメソッド / ヘッダ / バイナリが扱える (プリフライト OPTIONS が飛ぶ点に注意)
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const res = await fetch('https://example.com/data.json', { mode: 'cors' })
if (!res.ok) throw new Error(`HTTP ${res.status}`)
log.textContent = await res.text()
```

## 移行ノート

- `onload` ハンドラは `await fetch(...)` / `.then((res) => ...)` に置き換える
- `onerror` / `ontimeout` は、ネットワーク起因のエラーは `try/catch`、タイムアウトは `AbortController` + `AbortSignal.timeout(ms)` で表現する
- サーバ側の許可ヘッダは `Access-Control-Allow-Origin` が必須。XDR 時代の `XDomainRequestAllowed: 1` ヘッダは CORS では不要 (むしろ CORS プリフライトの設定が必要な場合がある)
- XDR は Cookie を送らない匿名リクエストだったため、認証前提の API に置き換える場合は `credentials: 'include'` を追加し、サーバの CORS 設定も合わせて見直す
- `responseText` しか無かった XDR に対し、`fetch` では `res.json()` / `res.blob()` / `res.arrayBuffer()` も利用可能

## 参考

- MDN: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- MDN: [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- Microsoft Learn (previous-versions): [XDomainRequest property (IHTMLWindow6)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/cc288132(v=vs.85))
- Microsoft Learn (previous-versions): [IHTMLXDomainRequest interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/cc288108(v=vs.85))
- Microsoft Learn (previous-versions): [AJAX - Introducing Cross-domain Request (XDR)](https://learn.microsoft.com/en-us/previous-versions/dd573303(v=vs.85))
