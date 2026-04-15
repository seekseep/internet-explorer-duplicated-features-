# IE 独自のイベントハンドラ群 (onpropertychange / onhelp / onlosecapture / onmovestart / onmoveend / onresizestart / onresizeend)

> IE が提供してきた独自イベント群。標準の Observer 系 API や Pointer / Keyboard イベントに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `MutationObserver` / `keydown` (F1) / `ResizeObserver` / `pointercancel` ・ `lostpointercapture` |

## 概要

IE は標準イベント以外に、要素のプロパティ変化、F1 ヘルプ、マウスキャプチャ喪失、contentEditable 要素のドラッグ移動・リサイズ開始/終了といった独自ユースケース向けのイベントを用意していた。いずれも W3C 仕様外で、Chromium ベースの Edge では実装されておらず、現行標準では別系統の API (Observer / Pointer Events / 標準キーボードイベント) で代替する。

| IE 独自イベント | 代表的な役割 | 置き換え |
| --- | --- | --- |
| `onpropertychange` | 要素の属性 / プロパティ変化通知 | `MutationObserver` |
| `onhelp` | F1 キー押下時のヘルプ起動 | `keydown` (key === 'F1') で自前ハンドル |
| `onlosecapture` | `setCapture()` で取ったマウスキャプチャが外れた通知 | Pointer Events の `lostpointercapture` / `pointercancel` |
| `onmovestart` / `onmoveend` | contentEditable 要素のドラッグ移動開始/終了 | 標準イベントなし。Pointer Events で自前実装 |
| `onresizestart` / `onresizeend` | contentEditable 要素のリサイズ開始/終了 | `ResizeObserver` (寸法変化の観測) |

## IE11 での使い方

- いずれも `on` プレフィックス付きで `attachEvent` / DOM0 ハンドラとして登録
- `onmovestart` / `onmoveend` / `onresizestart` / `onresizeend` は対象が contentEditable / absolutely positioned であることが要件
- `onlosecapture` は `element.setCapture()` でマウスキャプチャを取得した後、キャプチャが外れたタイミングで発火
- コード例: [`examples/1/`](examples/1/) (`onpropertychange` と `onresizestart` / `onresizeend` を代表として扱う)

```js
// 抜粋 (フルコードは examples/1/main.js)
input.attachEvent('onpropertychange', function () {
  var ev = window.event
  if (ev.propertyName === 'value') {
    log.innerText = 'value changed to ' + input.value
  }
})

box.attachEvent('onresizestart', function () {
  sizeLog.innerText = 'resize start'
})
box.attachEvent('onresizeend', function () {
  sizeLog.innerText = 'resize end ' + box.offsetWidth + 'x' + box.offsetHeight
})
```

## 廃止の理由

- いずれも W3C / WHATWG の標準イベントではなく、MSHTML (Trident) 固有の実装
- `onpropertychange` は DOM Mutation Events / DOM4 の `MutationObserver` で代替されたため標準化されなかった
- `onmove*` / `onresize*` は IE の contentEditable の特殊な Control Selection UI に紐付いた機能で、他ブラウザでは UI 自体が存在しない
- `onhelp` はブラウザ組み込みヘルプの廃止、`onlosecapture` は旧来の `setCapture` API ごと Pointer Events へ置き換わったため役目を終えている
- Chromium 版 Edge ではいずれも非搭載

## 現行標準での置き換え

- `onpropertychange` → `MutationObserver` で `attributes` を監視。`<input>` のユーザー入力で `value` を追うのであれば `input` イベントが直接的
- `onhelp` → `window.addEventListener('keydown', ...)` で `ev.key === 'F1'` を検知し、必要なら `ev.preventDefault()` でブラウザ既定のヘルプを抑止
- `onlosecapture` → Pointer Events の `element.setPointerCapture(pointerId)` とペアで `lostpointercapture` / `pointercancel` を購読
- `onmovestart` / `onmoveend` → 標準の対応イベントは無い。`pointerdown` → `pointermove` → `pointerup` を組み合わせてドラッグ移動を自前で組む
- `onresizestart` / `onresizeend` → 寸法変化の観測であれば `ResizeObserver` が適任。リサイズハンドル UI を自作する場合は Pointer Events で開始/終了を自前管理
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const observer = new MutationObserver((records) => {
  for (const r of records) {
    if (r.type === 'attributes' && r.attributeName === 'value') {
      log.textContent = `value attribute changed to ${input.getAttribute('value')}`
    }
  }
})
observer.observe(input, { attributes: true })

const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const { width, height } = entry.contentRect
    sizeLog.textContent = `size ${Math.round(width)}x${Math.round(height)}`
  }
})
ro.observe(box)
```

## 移行ノート

- `onpropertychange` は「プロパティ代入」でも発火したが、`MutationObserver` が拾うのは **属性 (attribute) の変更** のみ。JS プロパティへの代入を監視したい場合は getter/setter を自前で定義するか、`input` イベント等の意味論的なイベントへ置き換える
- `MutationObserver` のコールバックはマイクロタスクで非同期に呼ばれる。IE の `onpropertychange` は同期発火だったため、タイミング前提に依存したコードは見直しが必要
- `ResizeObserver` は開始/終了の区別を持たず、寸法が変わるたびに通知が来る。IE の `onresizestart` / `onresizeend` のような境界イベントが必要であれば、デバウンスや Pointer Events でのドラッグ状態管理で代替する
- `onhelp` はブラウザによって F1 の既定動作が異なる (ヘルプを開くとは限らない) ため、必要なら `preventDefault()` で打ち消しつつ自前のヘルプ UI を出す
- `onlosecapture` を使っていたコードは、`setCapture` ごと `setPointerCapture` へ書き換える必要がある
- `onmovestart` / `onmoveend` のように「ネイティブ UI の開始/終了」を当てにしていた機能は、同等の UI を Pointer Events で自前実装することになる

## 参考

- MDN: [`MutationObserver`](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver)
- MDN: [`ResizeObserver`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver)
- MDN: [`Element: lostpointercapture` event](https://developer.mozilla.org/en-US/docs/Web/API/Element/lostpointercapture_event)
- Microsoft Learn (previous-versions): [`onpropertychange` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa742857(v=vs.85))
- Microsoft Learn (previous-versions): [`onhelp` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa742441(v=vs.85))
- Microsoft Learn (previous-versions): [`onlosecapture` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741929(v=vs.85))
- Microsoft Learn (previous-versions): [`onmovestart` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752752(v=vs.85))
- Microsoft Learn (previous-versions): [`onmoveend` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa743521(v=vs.85))
- Microsoft Learn (previous-versions): [`onresizestart` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741947(v=vs.85))
- Microsoft Learn (previous-versions): [`onresizeend` event](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741946(v=vs.85))
