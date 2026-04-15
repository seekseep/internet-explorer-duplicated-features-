# filters / DXImageTransform

> IE 独自の視覚効果。`element.filters` コレクションと `filter: progid:DXImageTransform.Microsoft.*` による効果指定を、標準の CSS `filter` / `backdrop-filter` / `opacity` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE9 以降で非推奨、IE10 以降で動作対象外 — 標準モードでは無効) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | CSS `filter` / `backdrop-filter` / `opacity` |

## 概要

IE は Internet Explorer 4 時代から独自の「Visual Filters and Transitions」を搭載しており、`style.filter = "progid:DXImageTransform.Microsoft.Blur(pixelradius=5)"` のような文字列で blur / alpha / drop-shadow などの効果を指定できた。適用済みフィルタは `element.filters` コレクションから JS で列挙・操作できた。IE8 では `-ms-filter` という CSS プロパティ版も追加された。IE9 で非推奨、IE10 の標準モードでは無効化され、Chromium ベースの新 Edge では完全に削除されている。

## IE11 での使い方

- CSS から指定: `filter: progid:DXImageTransform.Microsoft.Blur(pixelradius=5)` (IE8 以降の標準モードでは `-ms-filter: 'progid:...'`)
- JS から操作: `element.filters`, `element.filters.item(0)`, `element.filters.length`
- 代表的な filter: `Alpha` (opacity), `Blur`, `DropShadow`, `Glow`, `BasicImage` (grayscale/invert/mirror/rotation), `Matrix` (transform), `Gradient`
- 対象要素は「hasLayout」である必要があり、`width` / `height` などを指定しておく
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var img = document.getElementById('photo')
img.style.filter = 'progid:DXImageTransform.Microsoft.Blur(pixelradius=4)'
// コレクション経由で参照
var f = img.filters.item(0)
```

## 廃止の理由

- W3C Filter Effects Module (CSS `filter` プロパティ) が標準化され、クロスブラウザで同じ表現ができるようになった
- `progid:DXImageTransform.*` は Microsoft 独自の COM ベース実装で、保守コスト・セキュリティ観点からも廃止が決まった
- IE9 で非推奨、IE10 の標準モードで無効化、Chromium ベースの新 Edge では `element.filters` / `-ms-filter` / `progid:` いずれも実装されていない

## 現行標準での置き換え

- CSS プロパティ `filter` に関数リスト (`blur()`, `grayscale()`, `drop-shadow()`, `opacity()`, `hue-rotate()`, `invert()`, `sepia()`, `saturate()`, `brightness()`, `contrast()`) を指定
- 背景にブラーをかけたい場合は `backdrop-filter` (要素の **背後** にかかる)
- 単純な不透明度は `opacity` プロパティ (IE の `Alpha` 相当)
- JS からは `element.style.filter = 'blur(4px)'` のように文字列で代入、または CSS クラスの付け外しで切り替える
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const img = document.getElementById('photo')
img.style.filter = 'blur(4px)'
// 複数効果は空白区切り
img.style.filter = 'blur(4px) grayscale(100%)'
```

## 移行ノート

- 主要な DX フィルタ → 標準 CSS の対応
  - `Alpha(opacity=50)` → `opacity: 0.5` もしくは `filter: opacity(50%)`
  - `Blur(pixelradius=N)` → `filter: blur(Npx)`
  - `BasicImage(grayscale=1)` → `filter: grayscale(100%)`
  - `BasicImage(invert=1)` → `filter: invert(100%)`
  - `BasicImage(mirror=1)` → `transform: scaleX(-1)`
  - `BasicImage(rotation=N)` → `transform: rotate(90deg * N)`
  - `DropShadow(color=..., offx=X, offy=Y)` → `filter: drop-shadow(Xpx Ypx color)` もしくは `box-shadow`
  - `Gradient(startColorstr=..., endColorstr=...)` → `background-image: linear-gradient(...)`
  - `Matrix(M11,M12,M21,M22, sizingMethod='auto expand')` → `transform: matrix(...)`
  - `AlphaImageLoader(src=..., sizingMethod='scale')` → `<img>` か `background-image` + `background-size`
- `element.filters` コレクションを列挙/変更しているコードは、`style.filter` の **文字列を組み立て直す** スタイルに書き換える。標準 CSS の `filter` は「関数のリスト」なのでコレクション API は存在しない
- 複数効果を動的に ON/OFF したい場合は、各効果ごとに CSS クラスを用意して `classList.toggle` で切り替えるのが保守しやすい
- `backdrop-filter` は要素の **背後** にかかる点で `filter` とは別物。すりガラス風 UI は `backdrop-filter` を使う
- `hasLayout` の制約は消えるため、`width` / `height` を明示しなくても効果が反映される

## 参考

- MDN: [CSS `filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/filter)
- MDN: [CSS `backdrop-filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)
- Microsoft Learn (previous-versions): [`-ms-filter` property](https://learn.microsoft.com/en-us/previous-versions/ms530752(v=vs.85))
- Microsoft Learn (previous-versions): [Visual Filters and Transitions Reference](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ms532853(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLFiltersCollection` interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752462(v=vs.85))
