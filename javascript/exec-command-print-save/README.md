# document.execCommand("Print") / document.execCommand("SaveAs")

> IE でブラウザ UI の「印刷」「名前を付けて保存」をスクリプトから呼び出すために使われた `execCommand` の特殊コマンド。現行は `window.print()` と `<a download>` などに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (`Print` / `SaveAs` コマンド) |
| Edge (Chromium) | `Print` → `window.print()` を推奨 / `SaveAs` は非対応 (標準置換なし) |
| 置き換え | `window.print()` / `<a download>` + `Blob` |

## 概要

IE では `document.execCommand(commandID)` の `commandID` に `Print` や `SaveAs` を渡すことで、ブラウザの「印刷」「名前を付けて保存」ダイアログをスクリプトから開くことができた。`execCommand` 自体は MDN でも非推奨 (Deprecated) とされ、Chromium ベースの Edge では `Print` は事実上 `window.print()` と同等の挙動に丸め込まれ、`SaveAs` は未実装のため呼んでも `false` が返る (何も起きない)。印刷のみ置き換えは容易だが、「名前を付けて保存」については直接の等価 API が存在しない。

## IE11 での使い方

- `document.execCommand('Print')` — ブラウザの印刷ダイアログを開く (`window.print()` とほぼ同義)
- `document.execCommand('SaveAs', true, 'filename.html')` — 「名前を付けて保存」ダイアログを開き、現在のドキュメントを保存する
- 第 2 引数 `showUI` と第 3 引数 `value` はコマンドに依存。`SaveAs` は `true` + ファイル名を推奨
- 戻り値は成否の boolean
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
document.execCommand('Print')
document.execCommand('SaveAs', true, 'page.html')
```

## 廃止の理由

- `document.execCommand` 全体が MDN / 仕様上 deprecated とされ、個別コマンドの互換実装もベンダ依存で揺れていた
- `Print` は `window.print()` という専用 API が HTML Living Standard に存在するため、`execCommand('Print')` を維持する必要がなくなった
- `SaveAs` はそもそも標準化されず、IE 独自。現行ブラウザは「任意のページを丸ごと保存」というユーザ操作をスクリプトから起動させない方針 (ユーザの明示的な操作が必要)
- Chromium ベースの Edge では `execCommand('SaveAs')` は実装されていない

## 現行標準での置き換え

### 印刷

- `window.print()` を呼ぶ。印刷ダイアログを開く標準 API
- `beforeprint` / `afterprint` イベントで前後処理が可能
- 印刷用 CSS は `@media print { ... }` で指定

### 名前を付けて保存

- 「現在表示中のページをそのまま保存する」ことを直接トリガする標準 API は存在しない
- ファイルの中身をスクリプトで組み立てて **ダウンロードさせる** のが慣用パターン:
  - `Blob` を作成 → `URL.createObjectURL(blob)` でオブジェクト URL を取り `<a download="filename">` の `href` に設定 → `a.click()`
  - 保存先フォルダの選択などが必要なら File System Access API (`window.showSaveFilePicker`) を使う。対応ブラウザ / secure context 要件あり
- いずれも **ユーザが保存するファイルの内容をスクリプト側が明示的に用意する** 必要があり、`SaveAs` の「現在開いている文書を丸ごと保存」とは目的がずれる点に注意
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
window.print()

const blob = new Blob([document.documentElement.outerHTML], { type: 'text/html' })
const a = document.createElement('a')
a.href = URL.createObjectURL(blob)
a.download = 'page.html'
a.click()
URL.revokeObjectURL(a.href)
```

## 移行ノート

- `document.execCommand('Print')` → `window.print()` に直接置換できる。戻り値 (boolean) が返らない点以外は互換
- `document.execCommand('SaveAs', ...)` には完全等価な置き換えが無い
  - 「自分で生成したテキスト / JSON / CSV を保存」用途なら `<a download>` + `Blob` で十分
  - 「現在のページを丸ごと保存」はスクリプトからは起こせない。ユーザに Ctrl+S を案内する、またはサーバ側で HTML を組み立ててダウンロード URL を返す設計に変える
  - File System Access API を使うと保存先パスを選ばせられるが、Chromium 系のみ・secure context 前提
- `execCommand` の戻り値で成否判定していたコードは、`window.print()` の場合は try/catch を張る程度、保存系はダウンロードトリガの副作用として割り切る
- 旧実装がキャレットや選択範囲に依存した別コマンド (`Copy`, `Cut`, `Paste` など) も使っていた場合は `navigator.clipboard` への移行を併せて検討する

## 参考

- MDN: [`Window.print()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/print)
- MDN: [`Document.execCommand()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/execCommand) (Deprecated)
- Microsoft Learn (previous-versions): [execCommand method (Internet Explorer)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ms536419(v=vs.85))
