# window.event

> 現在処理中のイベントオブジェクトをグローバルに公開する IE 独自プロパティ。ハンドラ第一引数の `Event` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE 独自の既定挙動) |
| Edge (Chromium) | 互換目的で残存。ただし非推奨 (MDN で Deprecated 扱い) |
| 置き換え | イベントハンドラに第一引数として渡される `Event` オブジェクトを使う |

## 概要

`window.event` は IE の古い DOM で採用されていた「いま処理中のイベントを保持するグローバル」。IE 系の `attachEvent` はハンドラに `Event` を引数で渡さないことがあり、その代わりに `window.event` を参照するのが定石だった。標準 DOM ではイベントはハンドラの第一引数に渡す設計で、グローバル変数で公開する仕様はない。Chromium ベースの Edge は互換のために一部シナリオで `window.event` を返す実装を残しているが、標準仕様ではなく将来動かなくなる可能性がある、と MDN でも明記されている。

## IE11 での使い方

- 任意のイベントハンドラ内から `window.event` で現在のイベントを取得できる
- IE の `attachEvent` で登録したハンドラは第一引数を受け取らないため、`window.event` が主な取得手段だった
- プロパティ名も IE 独特で、`event.srcElement` (= 標準の `target`)、`event.returnValue = false` (= `preventDefault()`)、`event.cancelBubble = true` (= `stopPropagation()`) など
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
btn.attachEvent('onclick', function () {
  var ev = window.event
  log.innerText = 'clicked: ' + ev.srcElement.id
  ev.returnValue = false
})
```

## 廃止の理由

- W3C DOM Events / UI Events 仕様では、イベントオブジェクトは `EventListener` の第一引数として渡す設計で、`window.event` のようなグローバル参照は標準化されていない
- MDN でも `Window.event` は Deprecated 扱いで、「shadow tree 内などでは値がずれる」「ブラウザ間で挙動が揃わない」と明記されている
- Chromium ベース Edge では、IE 時代のサイトが動くように `window.event` の一部挙動が残っているが、これは互換レイヤであり標準仕様ではない。将来的な削除やエッジケースでの非整合が前提

## 現行標準での置き換え

- `addEventListener` で登録したハンドラの第一引数を受け取り、そこからイベント情報にアクセスする
- `event.target` / `event.currentTarget` / `event.preventDefault()` / `event.stopPropagation()` など、すべて標準プロパティ・メソッドで置き換え可能
- アロー関数で書いてもハンドラ内の `this` をイベントターゲットに依存しないため、`event` 引数経由の参照が一貫して動く
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
btn.addEventListener('click', (ev) => {
  log.textContent = `clicked: ${ev.target.id}`
  ev.preventDefault()
})
```

## 移行ノート

- `window.event` 参照は第一引数の `Event` に置き換える。ハンドラシグネチャを `function (ev) { ... }` に変更
- プロパティ名を標準へ置換: `srcElement` → `target`、`returnValue = false` → `preventDefault()`、`cancelBubble = true` → `stopPropagation()`、`fromElement` / `toElement` → `relatedTarget`
- Chromium Edge でも `window.event` は「たまたま動く」が、Shadow DOM 内や非同期タスクから参照すると値が揺れる・`undefined` になる、といった不整合が起きる。依存コードを残さないこと
- 他人が書いたユーティリティが `window.event` を引数フォールバックにしている場合、`function handler(ev) { ev = ev || window.event; ... }` のようなパターンが残っていることがあるので同時に整理する
- グローバルイベント参照を前提にした関数設計 (引数を受け取らず `window.event` を掴む) は、呼び出し文脈と結合してしまうので、現行コードではイベントを明示的に引き回す形に書き直す

## 参考

- MDN: [`Window.event`](https://developer.mozilla.org/en-US/docs/Web/API/Window/event)
- MDN: [`EventTarget.addEventListener`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- MDN: [`Event`](https://developer.mozilla.org/en-US/docs/Web/API/Event)
- Microsoft Learn (previous-versions): [`event` Property (IHTMLWindow2)](https://learn.microsoft.com/en-us/previous-versions/aa741461(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLEventObj` interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703876(v=vs.85))
- Microsoft Learn (previous-versions): [Compatibility changes in IE11](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/bg182625(v=vs.85))
