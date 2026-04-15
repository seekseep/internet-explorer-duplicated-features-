# currentStyle

> IE 独自の「算出済みスタイル」読み取りプロパティ。現行の `window.getComputedStyle()` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `window.getComputedStyle(element)` |

## 概要

`element.currentStyle` は、外部/埋め込みスタイルシート、インラインスタイル、HTML 属性が合成された「現在適用されているスタイル」を返す IE 独自のプロパティ。`element.style` はインラインスタイルしか返さないため、カスケード後の値 (例: クラスで指定した `color`) を取得したい場面で使われた。読み取り専用で、書き込もうとすると IE8 以前ではエラーになった。Chromium ベースの新 Edge には実装されていない。

## IE11 での使い方

- `element.currentStyle` でその要素の現在の算出スタイルを返す
- 取得できるのはインライン/スタイルシート双方から合成された値
- プロパティ名は CSS 属性のキャメルケース (`backgroundColor`, `fontSize` など)
- 疑似要素 (`::before` など) のスタイルは取得できない
- 単位は CSS で指定された文字列そのまま (例: `"12pt"`, `"red"`)。算出ピクセル値は返らない
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var el = document.getElementById('box')
var color = el.currentStyle.backgroundColor
var fontSize = el.currentStyle.fontSize
```

## 廃止の理由

- W3C の CSSOM で標準化された `window.getComputedStyle()` と機能が重複し、IE 独自仕様として残っていた
- `getComputedStyle` は疑似要素に対応し、算出値 (px に解決された値など) を返すなど仕様として優れている
- IE11 でも `getComputedStyle` は利用可能で、IE 独自 API を使い続ける必然性が失われた
- Chromium ベースの新 Edge では `currentStyle` は実装されていない

## 現行標準での置き換え

- `window.getComputedStyle(element)` で `CSSStyleDeclaration` ライクな読み取り専用オブジェクトを取得
- 第 2 引数に `"::before"` などを渡すと疑似要素のスタイルも取得できる
- 返される値は解決済みの値 (長さは基本的に `px`、色は `rgb(...)` 形式など)
- プロパティアクセスは `getPropertyValue('background-color')` / `.backgroundColor` のどちらでも可
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const el = document.getElementById('box')
const style = window.getComputedStyle(el)
const color = style.backgroundColor
const fontSize = style.fontSize
```

## 移行ノート

- `element.currentStyle.xxx` → `getComputedStyle(element).xxx`
- 返り値の形式が変わる点に注意: `currentStyle` は CSS ソースに近い文字列、`getComputedStyle` は解決済みの値 (色は `rgb()` / `rgba()`、長さは `px`)
- 色を文字列比較しているコード (例: `currentStyle.color === 'red'`) は動かなくなる。`rgb(255, 0, 0)` での比較か、一度 DOM に当てて取得し直す
- `currentStyle` はプロパティ読み取りが同期で高速だったが、`getComputedStyle` はレイアウト確定を伴うため呼び出し頻度が高いとパフォーマンスに影響する。ループ中に複数プロパティを読むときは一度だけ `getComputedStyle` を呼んで変数に保持する
- 疑似要素のスタイル取得は `getComputedStyle(el, '::before')` が使える (IE 時代は不可だった)

## 参考

- MDN: [`Window.getComputedStyle()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle)
- Microsoft Learn (previous-versions): [`currentStyle` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703980(v=vs.85))
