# componentFromPoint

> ある座標にある「要素のどの構成部分」(クライアント領域 / スクロールバー / 外側 など) を返す IE 独自メソッド。現行標準では `document.elementFromPoint` + 独自ヒットテストに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Document.elementFromPoint` (+ 必要に応じて手動ヒットテスト) |

## 概要

`element.componentFromPoint(x, y)` は、指定したクライアント座標がその要素のどの「コンポーネント」に当たるかを文字列で返す IE 独自 API。戻り値は `""` (クライアント領域内) / `"outside"` / `"scrollbarHThumb"` / `"scrollbarVThumb"` / `"handleXX"` などで、主にスクロールバーをユーザが掴んでいる最中かどうかの判定などに使われていた。Chromium 版 Edge には存在しない。

## IE11 での使い方

- `element.componentFromPoint(x, y)` — `x`, `y` はクライアント座標 (ビューポート基準)
- 戻り値の文字列で領域種別を判別
- `onmousemove` で呼ぶと "どの領域の上にカーソルがあるか" を IE に問い合わせできる
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var where = box.componentFromPoint(ev.clientX, ev.clientY)
// "" / "outside" / "scrollbarVThumb" / "scrollbarHThumb" 等
```

## 廃止の理由

- W3C / WHATWG で標準化されず、IE 固有の拡張に留まった
- 同等の用途 (座標から要素を特定する) は `document.elementFromPoint` / `elementsFromPoint` で十分表現できる
- スクロールバー部品は実装ごとにレイアウトが異なり、JS から識別する標準仕様は用意されていない
- Chromium 版 Edge は本メソッドを実装していない

## 現行標準での置き換え

- `document.elementFromPoint(x, y)` で座標上の最前面要素を取得
- 「クライアント領域 / スクロールバー / 外側」の判別は、取得した要素の `getBoundingClientRect()` と `clientWidth` / `clientHeight` を比較して自前で行う
- 複数レイヤを扱うなら `document.elementsFromPoint(x, y)` を使う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const rect = box.getBoundingClientRect()
const onScrollbarV = ev.clientX >= rect.left + box.clientWidth && ev.clientX < rect.right
```

## 移行ノート

- `componentFromPoint` が返していた識別子 (`scrollbarVThumb` 等) は標準では取れないため、"スクロールバー帯の上か" 程度の粗い判定にとどめるのが現実的 (`scrollbarWidth = offsetWidth - clientWidth` を利用)
- IE の `componentFromPoint` はドラッグ中のスクロールバー掴み判定によく使われていたが、現行標準ではスクロール自体は UA が処理するため、そもそもアプリ側で判別する必要があるケースは減っている
- `outside` 相当は `elementFromPoint` が `null` を返すケース、または `contains` 判定で代用

## 参考

- MDN: [`Document.elementFromPoint`](https://developer.mozilla.org/en-US/docs/Web/API/Document/elementFromPoint)
- MDN: [`Document.elementsFromPoint`](https://developer.mozilla.org/en-US/docs/Web/API/Document/elementsFromPoint)
- Microsoft Learn (previous-versions): [`componentFromPoint` method (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703978(v=vs.85))
