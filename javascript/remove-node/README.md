# removeNode

> IE 独自のノード削除メソッド。標準の `Element.remove()` もしくは `Node.removeChild()` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Element.remove()` / `Node.removeChild()` |

## 概要

`removeNode` は IE が `IHTMLDOMNode` に生やしていた独自メソッドで、対象ノードを自分自身で DOM ツリーから取り外せる。引数の真偽値で子ノードを一緒に取り外すかを切り替えられ、戻り値として取り外されたノードを返す。標準 DOM には同名メソッドが存在せず、Chromium ベースの新 Edge では提供されない。

## IE11 での使い方

- `element.removeNode(removeChildren)` で対象要素を DOM から取り外す
- `removeChildren` 省略時 (`false`) は子要素が親に「昇格」し、対象要素だけが抜ける
- `removeChildren` に `true` を渡すと子孫ごと取り外される
- 戻り値は取り外されたノードへの参照
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var target = document.getElementById('target')
target.removeNode(true)
```

## 廃止の理由

- W3C DOM Level 1 で規定された `Node.removeChild()`、DOM Living Standard の `ChildNode.remove()` と機能が重複する IE 独自拡張だった
- 標準仕様に存在しないため、Chromium ベースの Edge / 他ブラウザでは実装されない
- `removeChildren=false` で子ノードだけを残す挙動は `ChildNode.replaceWith(...element.childNodes)` などの組み合わせで表現できる

## 現行標準での置き換え

- 自分自身を抜くだけなら `element.remove()` が最短
- 親経由で外すなら `parent.removeChild(element)` (取り外したノードが戻り値)
- 「要素だけ抜いて子は残す」(`removeNode(false)` 相当) は、子ノードを親に移してから `remove()` するか、`element.replaceWith(...element.childNodes)` を使う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const target = document.getElementById('target')
target.remove()
```

## 移行ノート

- `removeNode()` / `removeNode(false)` は「要素のみ削除して子を親に残す」という挙動なので、単純な `remove()` に置き換えると子も一緒に消える。挙動差に注意する
  - 子を残したい場合は `element.replaceWith(...element.childNodes)` を使う (`NodeList` はライブなのでスプレッドで静的化してから渡す)
- 戻り値として「取り外されたノード」を使っているコードは、`removeChild()` を使うか、`remove()` 前に参照を別変数に退避する
- `removeNode` は自分自身の参照から呼べたが、`removeChild` は親ノードが必要。親が不要な場面では `remove()` が便利

## 参考

- MDN: [`Element.remove()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/remove)
- MDN: [`Node.removeChild()`](https://developer.mozilla.org/en-US/docs/Web/API/Node/removeChild)
- Microsoft Learn (previous-versions): [`removeNode` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752477(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLDOMNode` interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704078(v=vs.85))
