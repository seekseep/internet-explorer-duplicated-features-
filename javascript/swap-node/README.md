# swapNode

> IE 独自のノード入れ替えメソッド。標準 DOM には存在しないため `replaceChild` / `insertBefore` の組み合わせで置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Node.replaceChild()` / `Node.insertBefore()` の組み合わせ |

## 概要

`swapNode` は IE が `IHTMLDOMNode` に生やしていた独自メソッドで、呼び出し元ノードと引数のノードをドキュメントツリー上で入れ替える。1 メソッドで 2 ノードの位置を交換できる便利関数だったが、W3C / WHATWG 仕様には採用されず、Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- `element.swapNode(otherElement)` で 2 つの要素の位置を入れ替える
- 戻り値は入れ替えられたノード (`IHTMLDOMNode`)
- 2 つのノードが親子関係にあってもそれぞれが異なるツリーにあっても呼び出し可能
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var a = document.getElementById('a')
var b = document.getElementById('b')
a.swapNode(b)
```

## 廃止の理由

- 標準 DOM に存在しない IE 独自拡張。W3C DOM / DOM Living Standard には対応物がない
- Chromium ベースの新 Edge では `Element.prototype.swapNode` 自体が提供されない
- 2 つの `replaceChild` もしくはプレースホルダを挟んだ `insertBefore` で同等の操作を記述できるため、標準化の動機が弱かった

## 現行標準での置き換え

- 標準 API に「2 ノード入れ替え」専用の関数はないため、自前ヘルパを用意して `replaceChild` / `insertBefore` で実装する
- プレースホルダ要素を挟む方法、もしくは `nextSibling` を保持して `insertBefore` する方法が定番
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
function swapNodes(a, b) {
  const aParent = a.parentNode
  const aNext = a.nextSibling === b ? a : a.nextSibling
  b.parentNode.insertBefore(a, b)
  aParent.insertBefore(b, aNext)
}
```

## 移行ノート

- 呼び出し元が隣接ノード / 親子関係にあるケースで素朴な 2 回の `insertBefore` は順序が崩れる。`nextSibling` を先に退避するか、プレースホルダを使う実装にする
- 2 ノードが別ツリーに属するときも `swapNode` は成立していたが、置き換え実装でも両方の親ノードを参照するので問題なく動く
- 戻り値を受けているコードは、ヘルパの戻り値 (入れ替え後の `a` ノードなど) を自前で返すように書き換える
- イベントリスナやフォーカス状態はノード自身に紐付いているので、入れ替え方式でも保持される

## 参考

- MDN: [`Node.replaceChild()`](https://developer.mozilla.org/en-US/docs/Web/API/Node/replaceChild)
- MDN: [`Node.insertBefore()`](https://developer.mozilla.org/en-US/docs/Web/API/Node/insertBefore)
- Microsoft Learn (previous-versions): [`swapNode` method](https://learn.microsoft.com/en-us/previous-versions/hh870424(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLDOMNode` interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704078(v=vs.85))
