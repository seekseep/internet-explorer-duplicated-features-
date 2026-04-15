# window.clipboardData

> IE が `window` 直下に実装していた同期的なクリップボード API。現行は非同期の `navigator.clipboard` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (ユーザ許可ダイアログ付き) |
| Edge (Chromium) | 廃止 / 未実装 |
| 置き換え | `navigator.clipboard.writeText()` / `navigator.clipboard.readText()` |

## 概要

`window.clipboardData` は IE 独自のクリップボード操作オブジェクトで、`getData('Text')` / `setData('Text', value)` で同期的にテキストの読み書きができた。任意のタイミングで呼べてしまう危険性があったため、IE ではドメインごとに「このページが〜クリップボードにアクセスしようとしています」という許可ダイアログが表示される実装になっていた。Chromium ベースの Edge には存在せず、W3C Clipboard API (`navigator.clipboard`) に置き換わっている。

## IE11 での使い方

- `window.clipboardData.setData('Text', value)` で書き込み (戻り値は成否の boolean)
- `window.clipboardData.getData('Text')` で読み取り (戻り値は文字列)
- 同期 API。関数呼び出しのその場で値が戻る
- 初回呼び出し時に IE がユーザ許可ダイアログを出す (許可された後はオリジンごとに記憶)
- 書式は `'Text'` か `'URL'` のみ (HTML / 画像などは扱えない)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
window.clipboardData.setData('Text', 'hello')
var text = window.clipboardData.getData('Text')
```

## 廃止の理由

- 同期 API かつ任意のタイミングで呼べる設計はクロスサイトでの情報漏洩 / 改ざんリスクが高く、標準化されなかった
- W3C が非同期の Clipboard API (`navigator.clipboard`) を策定し、secure context (HTTPS) とユーザジェスチャを前提にした
- Chromium ベースの Edge は IE の非標準 API を引き継がず、`window.clipboardData` は `undefined`

## 現行標準での置き換え

- 書き込み: `await navigator.clipboard.writeText(text)`
- 読み取り: `const text = await navigator.clipboard.readText()`
- いずれも Promise を返す非同期 API。`async/await` での利用が基本
- **secure context (HTTPS もしくは `http://localhost`) が必須**
- **ユーザジェスチャ (click / keydown 等のハンドラ内) から呼ぶ必要がある**。`setTimeout` の中などで勝手に呼ぶと `NotAllowedError` になる
- 読み取りは (ブラウザ設定次第で) 明示的なユーザ許可ダイアログが出る。書き込みは多くの場合ジェスチャ内なら無確認で通る
- 画像やリッチテキストは `navigator.clipboard.read()` / `write()` と `ClipboardItem` で扱う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
await navigator.clipboard.writeText('hello')
const text = await navigator.clipboard.readText()
```

## 移行ノート

- 同期 → 非同期への書き換えが最大の差分。戻り値を直接使っていたコードは `async` 関数化するか `.then(...)` で受ける
- `setData('Text', ...)` / `getData('Text')` の引数第一は MIME タイプ相当の文字列指定だったが、`writeText` / `readText` にはそもそも引数がない (テキスト固定)
- 呼び出しコンテキストが変わる: IE はどこから呼んでも良かったが、標準はイベントハンドラ内からの呼び出しが原則
- `http://` で配信されているページでは `navigator.clipboard` 自体が `undefined` になる。デプロイ先が HTTPS であることを確認する
- どうしてもユーザジェスチャ外から書き込みたい、または旧ブラウザを含む環境の暫定互換が必要な場合は `document.execCommand('copy')` (非推奨) との併用が選択肢になるが、長期的には `navigator.clipboard` に一本化する

## 参考

- MDN: [`Clipboard`](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- MDN: [`Clipboard.writeText()`](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- MDN: [`Clipboard.readText()`](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/readText)
- Microsoft Learn (previous-versions): [clipboardData Property (IHTMLWindow3)](https://learn.microsoft.com/en-us/previous-versions/aa741347(v=vs.85))
- Microsoft Learn (previous-versions): [IHTMLDataTransfer interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752703(v=vs.85))
- Microsoft Learn (previous-versions): [setData method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752707(v=vs.85))
