# style.pixel* / style.pos* プロパティ

> IE 独自の「数値として読み書きできる位置/サイズ」プロパティ群 (`pixelLeft/Top/Right/Bottom/Width/Height`, `posLeft/Top/Right/Bottom/Width/Height`)。現行では `parseFloat(style.left)` などの文字列パースや `getBoundingClientRect()` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `parseFloat(element.style.left)` 等、または `element.getBoundingClientRect()` |

## 概要

標準の `element.style.left` は `"10px"` のような **文字列** を返し、直接演算できない。IE は利便性のため、同じ情報を数値として扱える独自プロパティを提供していた。

- `pixelLeft` / `pixelTop` / `pixelRight` / `pixelBottom` / `pixelWidth` / `pixelHeight`
  - 単位に関わらず常に **ピクセル整数** として読み書きできる
- `posLeft` / `posTop` / `posRight` / `posBottom` / `posWidth` / `posHeight`
  - `style` プロパティで最後に指定された単位の **数値** を返す (例: `top: 2em` なら `2` を返す)

いずれも IE 独自拡張で、Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- 読み: `var x = el.style.pixelLeft` (数値)
- 書き: `el.style.pixelLeft = 120` (`"120px"` が `style.left` に書き込まれる)
- `pos*` は単位に依存する: `style.left = '2em'` のあと `style.posLeft` は `2`
- 対象要素は position 指定 (`absolute` / `relative` / `fixed`) されている必要がある (`left/top/right/bottom` の場合)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var box = document.getElementById('box')
box.style.pixelLeft = box.style.pixelLeft + 10 // 10px 右へ
var w = box.style.pixelWidth // 数値 (px)
```

## 廃止の理由

- W3C 仕様には存在しない IE 独自拡張で、他ブラウザでは常に実装されなかった
- 標準 API (`parseFloat(style.left)`, `getBoundingClientRect()`, `offsetWidth` など) で同じ値が得られる
- Chromium ベースの新 Edge では `pixel*` / `pos*` プロパティは undefined で、書き込んでも反映されない

## 現行標準での置き換え

- **インラインで指定した値を数値で読む**: `parseFloat(element.style.left)` (空文字なら `NaN`)
- **実際の描画上の位置・サイズを得る**: `element.getBoundingClientRect()` が返す `DOMRect` から `left` / `top` / `right` / `bottom` / `width` / `height` を使う (いずれもビューポート基準の数値)
- **レイアウト込みのサイズだけなら**: `element.offsetWidth` / `offsetHeight` (整数)
- **算出後の CSS 値を読む**: `parseFloat(getComputedStyle(el).left)`
- 書き込みは常に `element.style.left = value + 'px'` のように単位付き文字列で代入する
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const box = document.getElementById('box')
const current = parseFloat(box.style.left) || 0
box.style.left = current + 10 + 'px' // 10px 右へ
const rect = box.getBoundingClientRect()
const w = rect.width
```

## 移行ノート

- 読み: `el.style.pixelLeft` → `parseFloat(el.style.left) || 0` (style が未設定の場合に備えて fallback)
- 書き: `el.style.pixelLeft = 120` → `el.style.left = '120px'`
- 「実寸 (レイアウト後) が欲しい」用途で `pixelWidth` / `pixelHeight` を使っていた場合は、`getBoundingClientRect().width / .height` の方が正確 (小数を含み、transform も反映)。整数で十分なら `offsetWidth` / `offsetHeight` でも可
- `pos*` は `style` に書いた単位依存で値が変わる癖があり、そのまま再現する意味は薄い。意図が「インラインで書いた数値だけ欲しい」なら `parseFloat(style.xxx)`、「実寸が欲しい」なら `getBoundingClientRect()` に分解して置き換える
- 書き込み時の単位忘れ (`el.style.left = 120`) は現行ブラウザでは効かないので、必ず `'px'` を付ける。テンプレートリテラル (`` `${v}px` ``) を使うと読みやすい
- `right` / `bottom` は `getBoundingClientRect()` だとビューポート左上からの距離になる。CSS の `right: 10px` (右端からのオフセット) とは意味が違うので注意

## 参考

- MDN: [`HTMLElement.style`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style)
- MDN: [`Element.getBoundingClientRect()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect)
- MDN: [`Window.getComputedStyle()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle)
- Microsoft Learn (previous-versions): [`pixelLeft` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa768799(v=vs.85))
- Microsoft Learn (previous-versions): [`pixelBottom` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa768960(v=vs.85))
- Microsoft Learn (previous-versions): [`left` property (includes `posLeft` remark)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704144(v=vs.85))
