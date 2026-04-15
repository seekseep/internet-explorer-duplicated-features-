# createTextRange / TextRange

> IE 独自の `element.createTextRange()` と、それが返す `TextRange` オブジェクト。現行標準の `Range` + `Selection` API に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Document.createRange` / `Window.getSelection` (`Range` / `Selection`) |

## 概要

`element.createTextRange()` は、`body` / `button` / `input (type=text / hidden / password)` / `textarea` などに生えていた IE 独自メソッドで、戻り値として `TextRange` オブジェクトを返す。`TextRange` は要素内のテキスト位置をエッジ単位で保持する可変のレンジで、`.text` による読み書き、`.collapse()` によるキャレット化、`.select()` によるユーザー選択への反映、`.findText()` による検索、`.moveStart()` / `.moveEnd()` / `.move()` によるエッジ移動、といった独自メソッドを備えていた。テキスト編集 UI やリッチテキスト実装でよく使われたが、W3C の `Range` / `Selection` と重複する IE 固有仕様で、Chromium ベースの新 Edge では完全に削除されている。

## IE11 での使い方

- `element.createTextRange()` で `TextRange` オブジェクトを生成
- 代表的なメンバ:
  - `.text` — レンジ内のテキスト (取得/代入可)
  - `.htmlText` — レンジ内の HTML (取得のみ)
  - `.collapse(toStart)` — レンジを開始/終了エッジに畳む
  - `.select()` — レンジをユーザー選択として反映 (選択範囲のハイライト化)
  - `.findText(str, count, flags)` — レンジ内から文字列を検索し、見つかればレンジを一致範囲に合わせる
  - `.moveStart(unit, n)` / `.moveEnd(unit, n)` / `.move(unit, n)` — "character" / "word" / "sentence" / "textedit" 単位でエッジを動かす
  - `.duplicate()` — 同じ範囲の複製を作る
- `document.selection.createRange()` で現在のユーザー選択を `TextRange` として取得する派生経路もあった
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var target = document.getElementById('target')
var range = target.createTextRange()
if (range.findText('Lorem')) {
  range.select()
}
```

## 廃止の理由

- `TextRange` は IE 独自のテキスト範囲モデルで、W3C DOM Range (`document.createRange()` が返す `Range`) および Selection API (`window.getSelection()` が返す `Selection`) と機能的に重複していた
- Chromium ベースの新 Edge は IE 独自の MSHTML 系 API を引き継いでおらず、`createTextRange` / `TextRange` / `document.selection` いずれも存在しない
- IE 独自の "character" / "word" / "textedit" といったエッジ単位は標準仕様に対応物がなく、相互運用性の障害になっていた

## 現行標準での置き換え

- `document.createRange()` で空の `Range` を作り、`range.setStart(node, offset)` / `range.setEnd(node, offset)` または `range.selectNodeContents(node)` でエッジを設定する
- ユーザー選択に反映するときは `const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range)`
- 文字列検索は標準 API に一発で対応するものがないため、対象要素のテキストノードを走査して `indexOf` で位置を見つけ、`Range.setStart` / `setEnd` でエッジを当てる
- レンジのテキスト取得は `range.toString()`、書き換えは `range.deleteContents()` + `range.insertNode()`
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const target = document.getElementById('target')
const textNode = target.firstChild
const index = textNode.data.indexOf('Lorem')
if (index >= 0) {
  const range = document.createRange()
  range.setStart(textNode, index)
  range.setEnd(textNode, index + 'Lorem'.length)
  const sel = window.getSelection()
  sel.removeAllRanges()
  sel.addRange(range)
}
```

## 移行ノート

- `TextRange.text` の読み出しは `range.toString()`、書き換えは `range.deleteContents()` + `range.insertNode(document.createTextNode(newText))` に分解する
- `TextRange.collapse(true/false)` は `Range.collapse(true/false)` にほぼ素直に対応する (引数の意味も「開始側に畳むか」で同じ)
- `TextRange.select()` は「この範囲をユーザー選択として反映」する副作用で、標準では `Selection.removeAllRanges()` + `Selection.addRange(range)` に置き換える
- `TextRange.findText()` のような組み込み文字検索は標準 `Range` にはない。テキストノードを自前で走査するか、一致範囲の分だけ `Range` を組み立てるヘルパーを書く
- `moveStart` / `moveEnd` / `move` の "character" 単位はテキストノード内のオフセット操作で代替できるが、"word" / "sentence" / "textedit" 単位は自前でトークナイズする必要がある (完全互換は取れない)
- `<input>` / `<textarea>` 内のキャレット操作は `TextRange` ではなく `HTMLInputElement.setSelectionRange(start, end)` / `selectionStart` / `selectionEnd` に置き換える (これらは `Range` / `Selection` とは別系統)
- `document.selection.createRange()` は `window.getSelection().getRangeAt(0)` に置き換える

## 参考

- MDN: [`Document.createRange()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createRange)
- MDN: [`Range`](https://developer.mozilla.org/en-US/docs/Web/API/Range)
- MDN: [`Window.getSelection()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/getSelection)
- MDN: [`Selection`](https://developer.mozilla.org/en-US/docs/Web/API/Selection)
- Microsoft Learn (previous-versions): [`createTextRange` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703779(v=vs.85))
- Microsoft Learn (previous-versions): [Compatibility changes in IE11](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/dev-guides/bg182625(v=vs.85))
