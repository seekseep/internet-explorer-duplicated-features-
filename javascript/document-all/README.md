# document.all

> IE 独自の全要素コレクション。`document.all[...]` / `document.all.item()` / `document.all.tags()` を `getElementById` / `querySelector` / `querySelectorAll` / `getElementsByTagName` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 互換目的の痕跡のみ残存 (新規利用は非推奨) |
| 置き換え | `Document.getElementById` / `Document.querySelector` / `Document.querySelectorAll` / `Document.getElementsByTagName` |

## 概要

`document.all` は IE 4 時代に導入された独自 API で、ドキュメント内のすべての要素を表す `HTMLElementCollection` (IE 用語では `IHTMLElementCollection`) を返す。`document.all[id]` や `document.all("id")` のように ID / name で要素を取得したり、`document.all.item(i)` で添字アクセス、`document.all.tags("p")` でタグ名フィルタができた。`getElementById` 等の W3C DOM が普及する前の事実上の標準として、IE 系のスクリプトで広く使われていた。

Chromium ベースの現行 Edge にもブラウザ検出対策の "willful violation" として痕跡は残っているが、HTML Standard では obsolete 扱いであり、新規コードから使うべき API ではない。

## IE11 での使い方

- `document.all[id]` / `document.all(id)` — ID または name で要素を取得
- `document.all.item(indexOrName)` — インデックスまたは名前での取得
- `document.all.tags(tagName)` — 指定タグ名の要素コレクションを取得
- 戻り値は IE の `IHTMLElementCollection` (ライブコレクション)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var title = document.all['title']
var paragraphs = document.all.tags('p')
var first = document.all.item(0)
```

## 廃止の理由

- `document.getElementById` / `getElementsByTagName` (DOM Level 1) と `querySelector` / `querySelectorAll` (Selectors API) により、標準 API で完全に代替可能
- `document` を関数のように呼ぶ (`document.all("id")`)、配列アクセスと名前アクセスを混在させる、など標準 DOM と整合しない挙動が多い
- HTML Standard では後方互換のためだけに規定される obsolete feature であり、`typeof document.all === 'undefined'` として扱われる "willful violation" が定義されている

## 現行標準での置き換え

- 単一要素を ID で取得: `document.getElementById(id)`
- CSS セレクタで 1 件取得: `document.querySelector(selector)`
- CSS セレクタで全件取得: `document.querySelectorAll(selector)` (静的な `NodeList`)
- タグ名で取得: `document.getElementsByTagName(tagName)` (ライブな `HTMLCollection`)
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const title = document.getElementById('title')
const paragraphs = document.querySelectorAll('p')
const first = document.body.children[0]
```

## 移行ノート

- `document.all[id]` → `document.getElementById(id)` に置き換える (name 属性でしかヒットしないケースは `document.getElementsByName(name)` を検討)
- `document.all.tags(tag)` → `document.getElementsByTagName(tag)` または `document.querySelectorAll(tag)`
- `document.all.item(i)` の数値アクセスは標準では等価な API がない。用途に応じて `document.querySelectorAll('*')[i]` などに書き換えるが、通常は ID/セレクタ指定のロジックに直すほうが望ましい
- `querySelectorAll` は静的な `NodeList` を返す。DOM 変更を追随しないため、ループ中に要素を追加するコードではループ内での再取得や `getElementsByTagName` (ライブ) を使う
- IE 以外でも `document.all` が true 評価されることを期待する分岐 (IE 判定) は除去する

## 参考

- MDN: [`Document.all`](https://developer.mozilla.org/en-US/docs/Web/API/Document/all)
- MDN: [`Document.getElementById`](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById)
- MDN: [`Document.querySelectorAll`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)
- MDN: [`Document.getElementsByTagName`](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagName)
- Microsoft Learn (previous-versions): [`all Property`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa209138(v=office.11))
- Microsoft Learn (previous-versions): [`IHTMLElementCollection Collection`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa219327(v=office.11))
