# showModelessDialog

> IE 独自のモードレスダイアログ表示 API。現行の `<dialog>` 要素と `show()` メソッド、あるいは `window.open` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `HTMLDialogElement.show()` (同一ドキュメント) / `window.open` (別ウィンドウ) |

## 概要

`window.showModelessDialog` は、指定した URL の HTML ドキュメントをモードレス (= 呼び出し元の操作を止めない) な子ウィンドウとして表示する IE 独自の API だった。入力中でも裏のページを操作させたいツールパレット・ヘルプビューアのような用途で使われ、`showModalDialog` と同様に `dialogArguments` / `returnValue` で値の受け渡しができた。Chromium ベースの Edge では削除されている。

## IE11 での使い方

- `var win = window.showModelessDialog(url, varArgIn, options)`
- 返り値は子ウィンドウの `IHTMLWindow2` 参照。`showModalDialog` とは異なり呼び出し元をブロックしない
- `varArgIn` はコールバック関数やオブジェクトを渡すと、子ウィンドウ側で `window.dialogArguments` から参照できる。戻り値を返したい場合は事前に渡したコールバックを呼ぶ
- ユーザー操作起点でないとポップアップブロッカーに阻まれる
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
window.showModelessDialog(
  'palette.html',
  { onPick: function (color) { applyColor(color) } },
  'dialogWidth:240px;dialogHeight:180px',
)
```

## 廃止の理由

- `showModalDialog` と同じく別ドキュメントを子ウィンドウとしてロードするモデルが、現代のブラウザアーキテクチャに合わない
- HTML 仕様で `<dialog>` 要素のモードレス表示 (`.show()`) が標準化され、同一ドキュメント内でモードレス UI を完結できるようになった
- 別ウィンドウとしての挙動が必要な場合でも、標準の `window.open` で十分代替できる
- Chromium ベースの Edge は `showModelessDialog` を実装していない

## 現行標準での置き換え

- 同一ドキュメント内のモードレス UI: `<dialog>` 要素を用意し `dialog.show()` で表示する。`showModal()` と違い top layer に乗らず、背景の操作もブロックしない
- 別ウィンドウが必要な場合: `window.open(url, name, features)` を使い、`postMessage` / `BroadcastChannel` / `window.opener` でデータをやり取りする
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const palette = document.getElementById('palette')
palette.show()
palette.addEventListener('pick', (ev) => applyColor(ev.detail))
```

## 移行ノート

- `dialogArguments` / `returnValue` は存在しない。同一ドキュメントであれば通常の関数呼び出し / イベント / Promise で値を受け渡す
- 別ウィンドウ構成で `window.open` を使う場合、同一オリジン下で `window.opener` または `postMessage` 経由でデータをやり取りする
- `dialogWidth` / `dialogHeight` などのウィンドウ装飾文字列は、`<dialog>` なら CSS、`window.open` なら `features` の `width=` / `height=` に書き換える
- `<dialog>.show()` はモーダルではないので、ユーザーに操作を強制したい場面では `showModal()` を選ぶ
- IE 時代はダイアログに渡したコールバックを子側から同期的に呼び戻す使い方が多かったが、同一ドキュメントなら `CustomEvent` / Promise、別ウィンドウなら `postMessage` の非同期モデルに置き換える

## 参考

- MDN: [`HTMLDialogElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement)
- MDN: [`HTMLDialogElement.show()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/show)
- MDN: [`Window.open()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/open)
- Microsoft Learn (previous-versions): [`showModelessDialog` method (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741355(v=vs.85))
