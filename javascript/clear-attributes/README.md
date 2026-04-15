# clearAttributes

> IE 独自の「属性一括クリア」メソッド。`element.attributes` を走査して `removeAttribute` する実装に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `Element.attributes` + `Element.removeAttribute()` の組み合わせ |

## 概要

`clearAttributes` は IE が `IHTMLElement2` に生やしていた独自メソッドで、要素に設定されている「永続的な HTML 属性」をすべて取り除く。`id` / スタイル / スクリプト専用プロパティは保持されるなど一部例外がある独特の仕様だった。標準 DOM には同等 API がなく、Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- `element.clearAttributes()` で対象要素の属性をまとめて削除する
- 引数なし
- IE 仕様では「永続的な HTML 属性のみ」が対象で、`id` / スタイル / スクリプトのみのプロパティは影響を受けない
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var el = document.getElementById('target')
el.clearAttributes()
```

## 廃止の理由

- 標準仕様 (W3C DOM / DOM Living Standard) に相当する API は存在しない IE 独自拡張
- `element.attributes` の走査 + `removeAttribute` で容易に代替できる
- Chromium ベースの新 Edge では `Element.prototype.clearAttributes` 自体が提供されない

## 現行標準での置き換え

- `element.getAttributeNames()` で属性名の配列を取得し、`removeAttribute` で 1 つずつ外す
- あるいは `Array.from(element.attributes)` で `Attr` を静的化してから `removeAttribute(attr.name)` する
- `id` やスタイルを残したい (IE の挙動に寄せたい) 場合は、ループ内で名前を見てスキップする
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
function clearAttributes(element) {
  for (const name of element.getAttributeNames()) {
    element.removeAttribute(name)
  }
}
```

## 移行ノート

- IE の `clearAttributes` は `id` やインラインスタイルを残すが、素朴な置き換え実装ではこれらも削除される。挙動を完全に合わせるにはスキップリストを設ける
  - 例: `if (name === 'id' || name === 'style') continue`
- `element.attributes` はライブコレクションで、ループ中に `removeAttribute` するとインデックスがずれる。`getAttributeNames()` もしくは `Array.from(element.attributes)` で静的化してから回す
- `class` 属性もクリアされるので、CSS で見た目が崩れる可能性がある。必要に応じて事前に退避する
- `addEventListener` で登録したリスナは属性ではないため、属性クリアでは解除されない (IE の `clearAttributes` でも同じ)

## 参考

- MDN: [`Element.attributes`](https://developer.mozilla.org/en-US/docs/Web/API/Element/attributes)
- MDN: [`Element.removeAttribute()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/removeAttribute)
- Microsoft Learn (previous-versions): [`clearAttributes` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703977(v=vs.85))
