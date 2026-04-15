# document.selection

> IE 独自の選択オブジェクト。`document.selection.createRange()` を `window.getSelection()` + 標準 `Range` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Window.getSelection` / `Selection` / `Range` |

## 概要

`document.selection` は IE4 から IE11 まで提供されていた選択 API。`document.selection.createRange()` で `TextRange` (テキスト選択時) または `controlRange` (要素選択時) を返し、`text` プロパティで選択文字列を取り出したり、`pasteHTML` で HTML を差し込むといった編集操作ができた。リッチテキストエディタや WebBrowser コントロールを介した HTA / ActiveX 連携でよく使われていたが、W3C の Selection API とは別系統で互換性がない。

Chromium ベースの現行 Edge では `document.selection` そのものが存在しない。

## IE11 での使い方

- `document.selection` は `IHTMLSelectionObject` を返すプロパティ
- `document.selection.createRange()` で `TextRange` を生成
- `range.text` で選択テキスト、`range.htmlText` で選択範囲の HTML を取得
- `range.pasteHTML(html)` で選択範囲を HTML で置換
- ドキュメントあたり選択は 1 つだけ (複数レンジ非対応)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var range = document.selection.createRange()
var selected = range.text
range.pasteHTML('<mark>' + selected + '</mark>')
```

## 廃止の理由

- W3C / WHATWG の Selection API (`window.getSelection()` + `Range`) が標準化され、Firefox など他ブラウザが先行実装
- IE の `TextRange` は独自のモデル (文字単位の移動、`pasteHTML` 等) で標準の DOM Range と相互変換できない
- IE11 でも既に標準 API が併存しており、Chromium 版 Edge で `document.selection` は削除された

## 現行標準での置き換え

- `window.getSelection()` で `Selection` オブジェクトを取得
- `selection.getRangeAt(0)` で `Range` を取得 (選択が 1 つ以上ある場合)
- `selection.toString()` または `range.toString()` で選択テキスト
- 選択範囲の置換は `range.deleteContents()` + `range.insertNode(node)`、あるいは `document.execCommand('insertHTML', ...)` (非推奨だが現行 Edge で動作) など
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const selection = window.getSelection()
const range = selection.getRangeAt(0)
const selected = range.toString()
const mark = document.createElement('mark')
mark.textContent = selected
range.deleteContents()
range.insertNode(mark)
```

## 移行ノート

- `document.selection.createRange()` の戻り値は IE 独自 `TextRange`、標準 Range とは別物なので API を一対一で置き換えられない
- `range.text` → `range.toString()` / `selection.toString()`
- `range.htmlText` に完全等価な API はない。`range.cloneContents()` で `DocumentFragment` を取って自前でシリアライズするか、一時的な要素の `innerHTML` を利用する
- `range.pasteHTML(html)` → `range.deleteContents()` 後に `DocumentFragment` を `range.insertNode()` で挿入する。あるいは編集可能領域上では `document.execCommand('insertHTML', false, html)` が使えるが、`execCommand` 自体が非推奨
- 選択がない場合 `selection.rangeCount === 0` のガードを入れる (IE では `createRange` が必ず何かを返したため無条件でアクセスしていたコードは修正が必要)
- `<input>` / `<textarea>` 内の選択は `Window.getSelection()` では扱えない。`HTMLInputElement.selectionStart` / `selectionEnd` / `setSelectionRange()` を使う

## 参考

- MDN: [`Window.getSelection`](https://developer.mozilla.org/en-US/docs/Web/API/Window/getSelection)
- MDN: [`Selection`](https://developer.mozilla.org/en-US/docs/Web/API/Selection)
- MDN: [`Range`](https://developer.mozilla.org/en-US/docs/Web/API/Range)
- Microsoft Learn (previous-versions): [`selection Property`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa221063(v=office.11))
- Microsoft Learn (previous-versions): [`IHTMLSelectionObject interface`](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa768849(v=vs.85))
- Microsoft Learn (previous-versions): [`createRange method`](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa768846(v=vs.85))
