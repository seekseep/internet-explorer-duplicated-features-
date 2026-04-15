# applyElement

> IE 独自の「要素を包む / 内側に差し込む」メソッド。標準 DOM の `insertAdjacentElement` や `appendChild` の組み合わせで置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Node.appendChild()` / `Element.insertAdjacentElement()` の組み合わせ |

## 概要

`applyElement` は IE が `IHTMLElement2` に生やしていた独自メソッドで、既存要素を「別要素でラップする (outside)」あるいは「別要素を間に差し込んで既存の子要素をその下にぶら下げ直す (inside)」操作を 1 呼び出しで行える。ハイライト用の `<span>` を段落に巻き付けたいときなどに使われたが、Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- `element.applyElement(apply, where)` で、`apply` に渡した要素を `element` の親 / 子として差し込む
- `where` は省略可能で `'outside'` (デフォルト) と `'inside'` の 2 択
  - `'outside'`: `apply` が `element` をラップする親になる
  - `'inside'`: `apply` が `element` の直下に入り、それまでの子要素を全部引き取る
- 戻り値は挿入された `apply` 要素
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var target = document.getElementById('target')
var wrapper = document.createElement('mark')
target.applyElement(wrapper, 'outside') // <mark> が target をラップする
```

## 廃止の理由

- 標準仕様 (W3C DOM / DOM Living Standard) には `applyElement` に相当する API が存在しない IE 独自拡張
- `element.insertAdjacentElement('beforebegin', wrapper)` + `wrapper.appendChild(element)` の組み合わせで代替可能
- Chromium ベースの新 Edge では `Element.prototype.applyElement` 自体が提供されない

## 現行標準での置き換え

- 「要素をラップする (`outside`)」: 新しい親要素を `element` の位置に挿入してから、`element` をその子として移動する
- 「子ごと別要素に付け替える (`inside`)」: 新しい中間要素を作り、`element` の子ノードを順に `appendChild` で移してから `element.appendChild(inner)` する
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
function wrap(target, wrapper) {
  target.parentNode.insertBefore(wrapper, target)
  wrapper.appendChild(target)
}
```

## 移行ノート

- `applyElement('outside')` の置き換えは `insertAdjacentElement('beforebegin', wrapper)` + `wrapper.appendChild(element)` が簡潔。`replaceWith` を使う手もある (`target.replaceWith(wrapper); wrapper.appendChild(target)`)
- `applyElement('inside')` の置き換えでは、既存の子ノードを別の要素へ移すあいだライブ `NodeList` がイテレーション中に変化する点に注意。`Array.from(target.childNodes)` などで静的化してからループする
- 戻り値 (挿入された要素) を利用していたコードは、自前ヘルパから同じ要素を返すように書き換える
- イベントリスナは要素のまま維持される (ノード自体を動かしているだけなので属性・ハンドラも保持される)

## 参考

- MDN: [`Element.insertAdjacentElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/insertAdjacentElement)
- MDN: [`Node.appendChild()`](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)
- Microsoft Learn (previous-versions): [`applyElement` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703973(v=vs.85))
