# IE 独自のイベントオブジェクトプロパティ (srcElement / returnValue / cancelBubble)

> `window.event` 由来の IE 独自プロパティ群。現行の `event.target` / `preventDefault()` / `stopPropagation()` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | `srcElement` / `returnValue` / `cancelBubble` いずれも非推奨 (互換目的で残る箇所はあるが新規コードで使用禁止) |
| 置き換え | `event.target` / `event.preventDefault()` / `event.stopPropagation()` |

## 概要

IE では `attachEvent` で登録したハンドラに `Event` オブジェクトが引数で渡らず、`window.event` 経由で取得するスタイルが一般的だった。その `IHTMLEventObj` が持っていた `srcElement`、`returnValue`、`cancelBubble` の 3 プロパティは、それぞれ発火元要素の取得、既定動作のキャンセル、バブリング停止に使われる。いずれも W3C 標準の別 API に置き換えられており、Chromium 版 Edge では非推奨の互換プロパティとしてのみ残る (新規コードで使うべきではない)。

## IE11 での使い方

- `event.srcElement`: イベントを発生させた要素を取得 (標準の `event.target` 相当)
- `event.returnValue = false`: 既定動作をキャンセル (標準の `event.preventDefault()` 相当)
- `event.cancelBubble = true`: バブリングを停止 (標準の `event.stopPropagation()` 相当)
- `attachEvent` 経由のハンドラでは `window.event` から取得するのが定石
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
link.attachEvent('onclick', function () {
  var ev = window.event
  log.innerText = 'clicked ' + ev.srcElement.id
  ev.returnValue = false // 遷移をキャンセル
  ev.cancelBubble = true // 親へのバブルを停止
})
```

## 廃止の理由

- W3C DOM Level 2 Events で `target` / `preventDefault` / `stopPropagation` が標準化され、IE 独自プロパティと役割が完全に重複
- MDN では 3 つとも **Deprecated** と明記されており、仕様上も互換のためだけに残されている
- Chromium Edge では `window.event` 自体が一部互換のため残るが、`attachEvent` が削除されたため IE と同じ経路では取れない。新規実装では標準 API への統一が必須

## 現行標準での置き換え

- 発火元要素: `event.target` (加えて「ハンドラを登録した要素」は `event.currentTarget`)
- 既定動作キャンセル: `event.preventDefault()` (`cancelable: true` のイベントでのみ有効)
- バブリング停止: `event.stopPropagation()` (同一要素の他ハンドラも止める場合は `stopImmediatePropagation()`)
- いずれも `addEventListener` のハンドラ第 1 引数に渡る `Event` オブジェクトから呼ぶ
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
link.addEventListener('click', (ev) => {
  log.textContent = `clicked ${ev.target.id}`
  ev.preventDefault()
  ev.stopPropagation()
})
```

## 移行ノート

- `event.srcElement` → `event.target`。ただし「ハンドラが付いている要素」を参照したい場合は `event.currentTarget` を選ぶ (IE の `srcElement` に最も近いのは `target` の方)
- `event.returnValue = false` → `event.preventDefault()`。真偽逆転に注意 (`returnValue = true` は既定動作を許可)
- `event.cancelBubble = true` → `event.stopPropagation()`
- 同一要素上の他のリスナーまで止めたい場合のみ `stopImmediatePropagation()` を使う
- `window.event` 依存のコードは、ハンドラ引数に `Event` を受けるシグネチャへ書き換える

## 参考

- MDN: [`Event.target`](https://developer.mozilla.org/en-US/docs/Web/API/Event/target)
- MDN: [`Event.preventDefault`](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
- MDN: [`Event.stopPropagation`](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation)
- MDN: [`Event.srcElement` (deprecated)](https://developer.mozilla.org/en-US/docs/Web/API/Event/srcElement)
- MDN: [`Event.returnValue` (deprecated)](https://developer.mozilla.org/en-US/docs/Web/API/Event/returnValue)
- MDN: [`Event.cancelBubble` (deprecated)](https://developer.mozilla.org/en-US/docs/Web/API/Event/cancelBubble)
- Microsoft Learn (previous-versions): [`srcElement` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703868(v=vs.85))
- Microsoft Learn (previous-versions): [`returnValue` Property (IHTMLEventObj)](https://learn.microsoft.com/en-us/previous-versions/aa703898(v=vs.85))
- Microsoft Learn (previous-versions): [`cancelBubble` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ff975961(v=vs.85))
