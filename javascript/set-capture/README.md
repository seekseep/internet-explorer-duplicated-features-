# element.setCapture / document.releaseCapture

> IE 独自のマウスキャプチャ API。標準 Pointer Events の `setPointerCapture` / `releasePointerCapture` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE 独自 API、標準仕様なし) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Element.setPointerCapture(pointerId)` / `Element.releasePointerCapture(pointerId)` |

## 概要

`element.setCapture()` は、以降のマウスイベントを要素の外に出ても強制的にその要素へルーティングするための IE 独自 API。スライダーやドラッグハンドルのように「押したまま要素の外に出ても最後までイベントを受け取りたい」ケースで使われていた。解除は `document.releaseCapture()` で行う。W3C 仕様は存在せず、Chromium ベースの Edge では実装されていない (Gecko にもかつて実験実装があったが、すでに非推奨)。

## IE11 での使い方

- `element.setCapture(containerCapture?)` を `mousedown` 内で呼び、キャプチャを開始する
- 解除は `document.releaseCapture()`。要素ではなく document 側のメソッドである点に注意
- クリック 1 回ごとに自動的に `onlosecapture` が発火し、キャプチャが失われる。保持するには再度 `setCapture` を呼ぶ必要がある
- モーダルダイアログの表示、他ウィンドウへのフォーカス移動でもキャプチャが解除される
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
slider.attachEvent('onmousedown', function () {
  slider.setCapture()
})
slider.attachEvent('onlosecapture', function () {
  // キャプチャ終了処理
})
```

## 廃止の理由

- W3C / WHATWG の標準に存在しない IE 独自 API で、MDN でも「cross-browser support is poor」と明記されている
- 同じ用途は Pointer Events API の `setPointerCapture` / `releasePointerCapture` で標準化されており、機能的に重複する
- Chromium ベースの Edge は IE のレンダリングエンジンを引き継いでおらず、`HTMLElement.prototype.setCapture` は存在しない

## 現行標準での置き換え

- `pointerdown` ハンドラの中で `element.setPointerCapture(ev.pointerId)` を呼び、ポインタ単位でキャプチャする
- 解除は同じ要素に対して `element.releasePointerCapture(ev.pointerId)`。`pointerup` / `pointercancel` 時点でも自動的に解放される
- キャプチャ取得・解放のタイミングで `gotpointercapture` / `lostpointercapture` イベントが発火する
- マウスだけでなくタッチ・ペンでも同じコードで動くのが標準版のメリット
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
slider.addEventListener('pointerdown', (ev) => {
  slider.setPointerCapture(ev.pointerId)
})
slider.addEventListener('lostpointercapture', () => {
  // キャプチャ終了処理
})
```

## 移行ノート

- キャプチャの単位が「マウス全体」から「個別のポインタ (`pointerId`)」に変わる。複数指タッチも個別に扱える
- 解除メソッドの所属が変わる: IE は `document.releaseCapture()`、標準は `element.releasePointerCapture(pointerId)`
- IE では `onlosecapture` がクリックごとに自動発火するが、標準では `pointerup` / `pointercancel` の終了タイミングで `lostpointercapture` が発火する設計なので、呼び直しループは基本的に不要
- 併用していたマウス系イベント (`mousemove` など) は Pointer Events (`pointermove`) に寄せるのが自然。マウス互換イベントのままでも動くが、タッチ・ペンをサポートしたいなら `pointermove` を使う
- `setCapture(containerCapture)` の `containerCapture` 引数に相当する概念は標準版にはない。必要なら各子要素で `setPointerCapture` を呼ぶ

## 参考

- MDN: [`Element.setPointerCapture`](https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture)
- MDN: [`Element.releasePointerCapture`](https://developer.mozilla.org/en-US/docs/Web/API/Element/releasePointerCapture)
- MDN: [`Element.setCapture` (Deprecated / Non-standard)](https://developer.mozilla.org/en-US/docs/Web/API/Element/setCapture)
- Microsoft Learn (previous-versions): [`setCapture` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704037(v=vs.85))
- Microsoft Learn (previous-versions): [`releaseCapture` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752563(v=vs.85))
- Microsoft Learn (previous-versions): [`onlosecapture` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741929(v=vs.85))
