# MSPointer events (msPointerDown / msPointerUp / msPointerMove / msPointerOver / msPointerOut)

> IE10 / IE11 の `MS` 接頭辞付きポインタイベント。W3C で標準化された Pointer Events (`pointerdown` など) に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (ただし IE11 時点で既に非推奨扱い) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | 標準 Pointer Events (`pointerdown` / `pointerup` / `pointermove` / `pointerover` / `pointerout`) |

## 概要

IE10 が W3C Pointer Events の草案を先行実装する際に、実装差分を切り分ける目的でベンダー接頭辞 `MS` を付けた形で導入したのが `MSPointerDown` などのイベント群。マウス・タッチ・ペンを単一のイベントモデルで扱える、という思想は標準版 Pointer Events と同じだが、イベント名のほか `pointerType` が数値定数 (`MSPOINTER_TYPE_TOUCH` など) であるといった細部が異なる。IE11 で標準版 Pointer Events が追加されたタイミングで `MS` 接頭辞は非推奨になり、Chromium ベースの新 Edge では完全に削除された。

## IE11 での使い方

- `element.addEventListener('MSPointerDown', handler)` のようにキャメルケース + `MS` 接頭辞でイベント名を指定
- イベント本体は `MSPointerEvent` で、`pointerType` は数値 (例: `evt.MSPOINTER_TYPE_TOUCH` と比較)
- パン・ズームを無効化したい要素には CSS の `-ms-touch-action: none` を指定するのが定石
- サポート検出は `window.navigator.msPointerEnabled` を参照
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
if (window.navigator.msPointerEnabled) {
  canvas.addEventListener('MSPointerDown', onDown)
  canvas.addEventListener('MSPointerMove', onMove)
  canvas.addEventListener('MSPointerUp', onUp)
}
```

## 廃止の理由

- W3C Pointer Events が勧告候補になったことで、IE11 では接頭辞なしの標準名 (`pointerdown` など) が追加され、`MS` 接頭辞版は互換目的の重複 API となった
- Microsoft Learn の「Pointer Events updates」でも IE11 実装が標準仕様に合わせて変更されたと明記されており、接頭辞なしへの移行が推奨された
- Chromium ベースの Edge はそもそも IE のレンダリングエンジンを持たず、`MS` 接頭辞のイベント・定数 (`MSPOINTER_TYPE_*`) も実装されていない

## 現行標準での置き換え

- イベント名から `MS` 接頭辞を外し、すべて小文字にする (`MSPointerDown` → `pointerdown`)
- イベントオブジェクトは `PointerEvent`。`pointerType` は `'mouse' | 'pen' | 'touch'` の文字列
- パン・ズーム抑止は標準 CSS プロパティの `touch-action: none` に置き換える (`-ms-` 接頭辞を外すだけ)
- 機能検出は `window.PointerEvent` の有無で行う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
canvas.addEventListener('pointerdown', onDown)
canvas.addEventListener('pointermove', onMove)
canvas.addEventListener('pointerup', onUp)
```

## 移行ノート

- イベント名は `MSPointer*` → `pointer*` (すべて小文字) へ一括置換で対応可能
- `pointerType` の判定は `evt.pointerType === 'touch'` のような文字列比較に書き換える (数値定数 `MSPOINTER_TYPE_TOUCH` は存在しない)
- CSS の `-ms-touch-action` は `touch-action` に置換 (Edge Chromium では `-ms-` 接頭辞は認識されない)
- `navigator.msPointerEnabled` による機能検出は `'PointerEvent' in window` などに変更
- `MSGesture` / `MSGestureEvent` などの高レベルジェスチャ API は標準化されていないため、別途 Pointer Events から自前で合成するか、専用ライブラリを使う
- ポインタキャプチャの API 自体も `msSetPointerCapture` / `msReleasePointerCapture` → 標準 `setPointerCapture` / `releasePointerCapture` に移行する

## 参考

- MDN: [Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
- MDN: [`PointerEvent`](https://developer.mozilla.org/en-US/docs/Web/API/PointerEvent)
- Microsoft Learn (previous-versions): [Pointer and gesture events in Internet Explorer 10](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/hh673557(v=vs.85))
- Microsoft Learn (previous-versions): [`onmspointerdown` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj191898(v=vs.85))
- Microsoft Learn (previous-versions): [`onmspointermove` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj191902(v=vs.85))
- Microsoft Learn (previous-versions): [`onmspointerup` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj191908(v=vs.85))
- Microsoft Learn (previous-versions): [`onmspointerover` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj191906(v=vs.85))
- Microsoft Learn (previous-versions): [`onmspointerout` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj191904(v=vs.85))
- Microsoft Learn (previous-versions): [Compatibility changes in IE11](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/bg182625(v=vs.85))
