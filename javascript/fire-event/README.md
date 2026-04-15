# fireEvent

> IE 独自の合成イベント発火メソッド。現行の `dispatchEvent` と `Event` / `CustomEvent` コンストラクタに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `EventTarget.dispatchEvent` + `new Event()` / `new CustomEvent()` |

## 概要

`fireEvent` は IE が `IHTMLElement3` 経由で提供してきた独自 API で、任意の要素に対して指定したイベントを同期的に発火させるためのもの。ユニットテストやウィジェット間の通知、組み込み UI から特定の DOM イベントを擬似的に起こす用途で使われた。IE11 まで利用可能で、Chromium ベースの新 Edge では実装されていない。

## IE11 での使い方

- `element.fireEvent(sEvent, [oEventObject])` で発火
- `sEvent` は `on` プレフィックス付き (`"onclick"`, `"onchange"` など)
- 第 2 引数は任意の `IHTMLEventObj` 相当オブジェクト。`document.createEventObject()` で生成して追加のプロパティを載せることができた
- 戻り値は `VARIANT_BOOL`。キャンセル可能なイベントがキャンセルされた場合 `false` を返す
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var target = document.getElementById('target')
var evObj = document.createEventObject()
evObj.detail = 'hello from fireEvent'
target.fireEvent('onclick', evObj)
```

## 廃止の理由

- W3C DOM Level 2 / DOM4 で標準化された `dispatchEvent` + イベントコンストラクタと重複しており、IE 独自仕様として残存
- `on` プレフィックス、`createEventObject` などの API 面でも標準と乖離があり、相互運用性の妨げになっていた
- Chromium ベースの Edge では `fireEvent` / `createEventObject` とも非搭載

## 現行標準での置き換え

- `new Event(type, { bubbles, cancelable })` で基本イベントを、任意データを載せたい場合は `new CustomEvent(type, { detail, bubbles, cancelable })` を生成
- `element.dispatchEvent(event)` で同期的に発火。戻り値は `preventDefault` されなければ `true`
- 型名は `on` プレフィックスなし (`"click"` 等)。`Event` が対応していないインタフェースを使うイベント (例: `MouseEvent`, `KeyboardEvent`) は対応するコンストラクタを使う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const target = document.getElementById('target')
const ev = new CustomEvent('app:ping', {
  detail: 'hello from dispatchEvent',
  bubbles: true,
  cancelable: true,
})
target.dispatchEvent(ev)
```

## 移行ノート

- イベント名の `on` プレフィックスを外す (`"onclick"` → `"click"`)
- `document.createEventObject()` に載せていた追加プロパティは `CustomEvent` の `detail` に移す。任意の独自プロパティを標準 `Event` 本体に生やすのは避ける
- `MouseEvent` / `KeyboardEvent` 等の具象インタフェースが必要な場合は専用コンストラクタ (`new MouseEvent('click', { bubbles: true, cancelable: true, view: window })`) を使う
- `fireEvent` の戻り値 (キャンセル結果) を見ていた場合、`dispatchEvent` の戻り値 (`false` ならキャンセルされた) に置き換えられる
- `dispatchEvent` も同期的に実行されるため、呼び出しタイミングの前提は維持できる

## 参考

- MDN: [`EventTarget.dispatchEvent`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/dispatchEvent)
- MDN: [`CustomEvent`](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)
- Microsoft Learn (previous-versions): [`fireEvent` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703947(v=vs.85))
