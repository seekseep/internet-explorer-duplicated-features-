# createControlRange / ControlRange

> IE 独自の `body.createControlRange()` と、それが返す `ControlRange` コレクション。複数の要素をまとめて「コントロール選択」していた仕組み。現行標準には直接の対応物がなく、要素配列 + アウトライン装飾で代替する。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | 直接の標準 API なし (アプリ側で要素配列 + CSS アウトラインを管理) |

## 概要

`createControlRange` は `body` などに生えていた IE 独自メソッドで、画像や `object` などの「コントロール」要素を複数まとめて選択状態にする `ControlRange` コレクションを返した。テキストの `TextRange` と対になる概念で、`range.add(element)` で要素を追加し、`range.select()` で IE 上に複数選択ハイライト (四隅のハンドル付き選択枠) として反映できた。主に IE の `designMode` / `contentEditable` 下でのリッチテキスト編集 UI や、独自のビジュアルエディタで使われていた。W3C 標準に対応物はなく、Chromium ベースの新 Edge では完全に削除されている。

## IE11 での使い方

- `body.createControlRange()` で空の `ControlRange` コレクションを生成
- 代表的なメンバ:
  - `.add(element)` — コントロール要素 (`img`、`object`、`input` など) を追加
  - `.remove(index)` — インデックス指定で要素を外す
  - `.item(index)` / `.length` — コレクションとしての要素アクセス
  - `.select()` — IE 上に複数選択ハイライトとして反映
  - `.scrollIntoView()` — 選択範囲を見えるようにスクロール
- `document.selection.createRange()` も、コントロール選択時はこの `ControlRange` を返した
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var range = document.body.createControlRange()
range.add(document.getElementById('img1'))
range.add(document.getElementById('img2'))
range.select()
```

## 廃止の理由

- `ControlRange` は W3C / WHATWG の仕様に存在しない IE 独自の概念で、Chromium ベースの Edge は MSHTML 由来のこの経路を引き継いでいない
- `Selection` API は 1 つ以上の `Range` を保持できる建て付けではあるものの、実装上は各ブラウザとも「単一の文書内レンジ」のみを許容しており (Firefox は複数 Range をある程度許容するが、Chromium は `addRange` で 2 つ目以降を無視する)、「複数の独立要素を束ねて選択状態として扱う」`ControlRange` のユースケースを直接満たす標準 API は存在しない
- リッチテキスト編集自体が `contentEditable` + `execCommand` の非推奨化を経て各フレームワーク側で再実装される方向にあり、ブラウザ側での複数コントロール選択は仕様化されないまま消えた

## 現行標準での置き換え

- 直接の置き換え API はない。アプリ側で以下を自分で管理する:
  - 選択中の要素を保持する配列 (または `Set`)
  - クリック / Ctrl+クリック / Shift+クリックで配列に追加・削除するハンドラ
  - 選択状態を表す CSS クラス (例: `outline` を使って選択枠を描く) の付け外し
  - 「まとめて削除 / 移動 / コピー」などの操作は、その配列を対象にアプリ側で実装
- `Selection` API に `addRange` を複数回呼んで代用することは、Chromium では 2 つ目以降が無視されるため実質不可能
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const selected = new Set()
function toggle(el) {
  if (selected.has(el)) {
    selected.delete(el)
    el.classList.remove('is-selected')
  } else {
    selected.add(el)
    el.classList.add('is-selected')
  }
}
```

## 移行ノート

- `ControlRange.add()` → 自前配列への `push` / `Set.add`、かつ要素に選択用クラスを付ける
- `ControlRange.remove(i)` → 配列からの除去 + クラス剥がし
- `ControlRange.select()` に相当するブラウザ側の「複数要素ハイライト」は存在しないため、**見た目は CSS で自前で描く** (`outline`、`box-shadow`、疑似要素など)
- キーボードショートカット (Delete でまとめて削除、矢印で移動 など) は、選択配列を対象にアプリ側でイベント処理する
- `document.selection.type === 'Control'` の分岐に依存していたコードは、アプリの選択状態モデル側の分岐に書き換える
- フォーカス管理: 複数要素を同時にフォーカスすることはできないため、代表要素 1 つに `tabindex` を設定して `focus()` させ、他はアプリ状態として保持するパターンが現実的
- 完全互換は取れない。特に「ネイティブの選択ハンドル UI」「`contentEditable` 下で `ControlRange` が効くキーボード編集挙動」は再現できない点を明記しておく

## 参考

- MDN: [`Selection`](https://developer.mozilla.org/en-US/docs/Web/API/Selection)
- MDN: [`Range`](https://developer.mozilla.org/en-US/docs/Web/API/Range)
- Microsoft Learn (previous-versions): [`createControlRange` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703979(v=vs.85))
- Microsoft Learn (previous-versions): [Compatibility changes in IE11](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/bg182625(v=vs.85))
