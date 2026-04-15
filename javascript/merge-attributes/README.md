# mergeAttributes

> IE 独自の「属性コピー」メソッド。`src.attributes` を走査して `dest.setAttribute` で移植する実装に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Element.attributes` + `Element.setAttribute()` の組み合わせ |

## 概要

`mergeAttributes` は IE が `IHTMLElement3` に生やしていた独自メソッドで、ある要素の属性・イベントハンドラ・一部のスクリプト専用プロパティを別要素へまとめてコピーする。要素を別タグに「置き換え」ながら属性を引き継ぎたいときに利用された。Chromium ベースの新 Edge では提供されない。

## IE11 での使い方

- `dest.mergeAttributes(src, pvarFlags)` で `src` の属性を `dest` にコピーする
- `pvarFlags` は省略可能で、受け取り側 (`dest`) の識別情報 (ID など) を保持するかどうかを指定する
- `id` / `name` / インラインハンドラ (`onclick` など) もコピー対象になる
- 戻り値は HRESULT (JS 側では通常 `undefined`)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var oldEl = document.getElementById('old')
var newEl = document.createElement('button')
newEl.mergeAttributes(oldEl)
oldEl.parentNode.replaceChild(newEl, oldEl)
```

## 廃止の理由

- W3C DOM / DOM Living Standard に相当する API は存在しない IE 独自拡張
- `src.attributes` を走査して `dest.setAttribute` で写すだけで代替できるため、ブラウザに組み込む必然性が低い
- Chromium ベースの新 Edge では `Element.prototype.mergeAttributes` 自体が提供されない

## 現行標準での置き換え

- `src.attributes` (`NamedNodeMap`) を `for...of` で走査し、各 `Attr` の `name` / `value` を `dest.setAttribute` へ渡す
- `class` / `id` など衝突しうる属性を個別制御したい場合は、ループ内で名前を見て分岐する
- インラインイベントハンドラ (`onclick` など) を属性として持っている場合は `setAttribute` 経由で引き継がれる。`addEventListener` で登録したリスナは属性ではないので別途コピーが必要
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
function mergeAttributes(dest, src) {
  for (const attr of src.attributes) {
    dest.setAttribute(attr.name, attr.value)
  }
}
```

## 移行ノート

- `addEventListener` で登録したリスナは `attributes` に現れないため、IE 時代に「属性としての `onclick` を `mergeAttributes` で引き継ぐ」つもりだった箇所が、標準イベント登録に書き換わっていると挙動が合わない
- `style` 属性はそのままコピーされるが、インラインスタイルを `element.style.cssText` で管理している場合は別途コピーする
- `src.attributes` はライブコレクションだが、読み取るだけなら問題ない。安全のために `Array.from(src.attributes)` で静的化してから走査するのも可
- `dest` に既に同名属性がある場合、`setAttribute` は上書きする。元の値を残したい属性は事前に退避するか、ループ内でスキップする

## 参考

- MDN: [`Element.attributes`](https://developer.mozilla.org/en-US/docs/Web/API/Element/attributes)
- MDN: [`Element.setAttribute()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute)
- Microsoft Learn (previous-versions): [`mergeAttributes` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703955(v=vs.85))
