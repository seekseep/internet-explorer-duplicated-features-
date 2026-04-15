# attachEvent / detachEvent

> IE 独自のイベントハンドラ登録メソッド。現行の `addEventListener` / `removeEventListener` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (ただし IE11 時点で既に非推奨扱い) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `EventTarget.addEventListener` / `removeEventListener` |

## 概要

`attachEvent` は IE がサポートしてきた独自のイベント登録 API。引数のイベント名に `on` プレフィックスを付ける (`onclick` など)、ハンドラの `this` が `window` を指す、キャプチャフェーズを扱えない、など標準の `addEventListener` と大きく挙動が異なる。IE11 の edge mode / 標準モードで利用可能だったが、Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- `element.attachEvent(sEvent, fpNotify)` で登録、`element.detachEvent(sEvent, fpNotify)` で解除
- `sEvent` は `on` プレフィックス付き (`"onclick"`, `"onchange"` など)
- ハンドラ内の `this` は `window` になる。イベントオブジェクトは引数で渡されない場合があり、`window.event` で取得するのが定石
- バブリングフェーズのみ。キャプチャは扱えない
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var btn = document.getElementById('btn')
btn.attachEvent('onclick', function () {
  var ev = window.event
  ev.returnValue = false
})
```

## 廃止の理由

- W3C DOM Level 2 Events で標準化された `addEventListener` と重複し、IE 独自仕様として残っていた
- IE11 の「Compatibility changes」で標準 API への移行が案内され、Chromium ベースの Edge では非搭載
- ハンドラの `this`、キャプチャ非対応、`on` プレフィックスなど相互運用性の障害となっていた

## 現行標準での置き換え

- `element.addEventListener(type, listener, options)` で登録、`element.removeEventListener(type, listener, options)` で解除
- `type` は `on` プレフィックスなし (`"click"`, `"change"`)
- ハンドラ内の `this` はイベントターゲット、第一引数に `Event` オブジェクトが渡る
- `options` でキャプチャ / `once` / `passive` / `signal` (AbortSignal) を指定可能
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const btn = document.getElementById('btn')
btn.addEventListener('click', (ev) => {
  ev.preventDefault()
})
```

## 移行ノート

- イベント名の `on` プレフィックスを外す (`"onclick"` → `"click"`)
- ハンドラ内で `window.event` に依存している場合、第一引数の `Event` を使うように書き換え
- `event.srcElement` → `event.target`、`event.returnValue = false` → `event.preventDefault()`、`event.cancelBubble = true` → `event.stopPropagation()`
- ハンドラ内の `this` の指す対象が変わる点に注意 (IE: `window`、標準: 登録先の要素)
- `detachEvent` で解除する場合は登録時と同じ関数参照を渡す必要があったが、標準 `removeEventListener` でも同じ制約なので置き換えに支障はない

## 参考

- MDN: [`EventTarget.addEventListener`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- MDN: [`EventTarget.removeEventListener`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)
- Microsoft Learn (previous-versions): [`IHTMLElement2::attachEvent`](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703974(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLWindow3::attachEvent`](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741345(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLWindow3::detachEvent`](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741346(v=vs.85))
- Microsoft Learn (previous-versions): [Compatibility changes in IE11](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/bg182625(v=vs.85))
