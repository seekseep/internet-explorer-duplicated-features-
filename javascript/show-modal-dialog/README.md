# showModalDialog

> IE 独自のモーダルダイアログ表示 API。現行の `<dialog>` 要素と `showModal()` メソッドに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (ただし IE10 以降で非推奨扱い) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `HTMLDialogElement.showModal()` |

## 概要

`window.showModalDialog` は、指定した URL の HTML ドキュメントを新しいウィンドウにモーダル表示し、ダイアログ側で設定した `window.returnValue` を呼び出し側の戻り値として同期的に受け取れる API だった。ユーザーへの入力要求や確認ダイアログを「呼び出した行で結果が得られる」形で書ける手軽さから、業務系アプリケーションで多用されたが、別ドキュメントをブロッキング表示するモデルは Web プラットフォームとして扱いにくく、Chromium ベースの Edge では削除されている。

## IE11 での使い方

- `var retval = window.showModalDialog(dialog, varArgIn, varOptions)`
- `dialog` は開く HTML のURL、`varArgIn` は子ダイアログの `window.dialogArguments` として渡される値、`varOptions` は `dialogWidth:400px;dialogHeight:300px` のようなセミコロン区切り文字列
- ダイアログが閉じるまで呼び出し元のスクリプトは停止し、子ダイアログが `window.returnValue` に代入した値が戻り値となる
- ユーザー操作を起点とした呼び出しでないとポップアップブロッカーに阻まれる
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var result = window.showModalDialog(
  'dialog.html',
  { message: 'name?' },
  'dialogWidth:320px;dialogHeight:200px',
)
```

## 廃止の理由

- 別ドキュメントをロードしつつ呼び出し元スクリプトをブロックするという同期・クロスドキュメントのモデルが、プロセス分離や非同期処理を前提とする現代のブラウザアーキテクチャと整合しない
- HTML 仕様で標準化された `<dialog>` 要素と `HTMLDialogElement.showModal()` が登場し、同一ドキュメント内でモーダル UI を構築できるようになった
- Chromium は早期に `showModalDialog` を削除し、Chromium ベースの Edge もこれを踏襲して未搭載

## 現行標準での置き換え

- ページ内に `<dialog>` 要素を配置し、`dialog.showModal()` で top layer にモーダル表示する
- 同一ドキュメント内なので引数・戻り値は普通の JavaScript の変数 / Promise で受け渡せる
- 閉じるときは `dialog.close(returnValue)`、呼び出し側は `close` イベントや Promise で結果を受け取る
- 呼び出しは同期的にブロックしないため、戻り値を待つコードは `await` で書き直す
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const dialog = document.getElementById('dialog')
dialog.showModal()
dialog.addEventListener('close', () => {
  console.log(dialog.returnValue)
})
```

## 移行ノート

- 同期的な戻り値取得はできなくなるため、呼び出し側を Promise / `async`・`await` ベースに書き換える必要がある
- ダイアログの中身は別 HTML ではなく同一ドキュメント内の `<dialog>` に移す。どうしても別ドキュメントを出したい場合は `<iframe>` を `<dialog>` に埋める構成が近い
- `window.dialogArguments` / `window.returnValue` は存在しない。引数は通常の関数呼び出しで渡し、戻り値は `dialog.close(value)` と `dialog.returnValue` で受け渡す
- `dialogWidth` / `dialogHeight` などのオプション文字列は CSS で代替する
- フォーカス管理・`Esc` キーでのキャンセル・背景の inert 化は `showModal()` が自動で行うため、IE 時代に自前で書いていた処理は不要になる

## 参考

- MDN: [`HTMLDialogElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement)
- MDN: [`HTMLDialogElement.showModal()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal)
- Microsoft Learn (previous-versions): [`showModalDialog` method (Internet Explorer)](https://learn.microsoft.com/en-us/previous-versions/ms536759(v=vs.85))
- Microsoft Learn (previous-versions): [`showModalDialog` method (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741502(v=vs.85))
