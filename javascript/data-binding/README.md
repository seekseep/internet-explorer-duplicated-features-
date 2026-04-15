# IE Data Binding (dataFld / dataSrc / dataFormatAs / recordset)

> Data Source Object (DSO) と HTML 要素を `dataSrc` / `dataFld` 属性で宣言的に結び付け、レコードセットを表に流し込む IE 独自のデータバインディング機構。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE8 以降は互換モード中心で扱いが縮小) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | 直接の標準 API はなし。**手動で DOM を組み立てる** か、フレームワーク (React / Vue / Svelte など) を使う |

## 概要

IE4〜IE11 には "Data Binding" と呼ばれる機構があり、`<xml>` Data Island や `<object classid="clsid:...">` で用意した DSO を、HTML 要素側の `datasrc="#dso"` / `datafld="fieldName"` / `dataformatas="text|html"` 属性で宣言的に結び付けられた。`<table>` に対して使うと、レコードセットの行数だけ行が自動的に繰り返されるといった特徴があった。DOM からは `element.dataSrc` / `element.dataFld` / `element.dataFormatAs` / `element.recordset` として読み書きできた。Chromium 版 Edge ではすべて無視される。

## IE11 での使い方

- XML Data Island (`<xml id="books" src="books.xml">`) や TDC / RDS などで DSO を定義
- 表示側の要素に `datasrc="#books"` で DSO を、`datafld="title"` で列名を指定
- `<table>` に付けると自動行展開、`<span>` / `<div>` に付けると単一値バインド
- `dataformatas="html"` を指定するとフィールド値を HTML として描画
- DOM 側から `element.recordset` で現在バインドされている ADO Recordset を取得
- コード例: [`examples/1/`](examples/1/)

```html
<!-- 抜粋 (フルコードは examples/1/index.html) -->
<xml id="books">
  <records>
    <record><title>IE の本</title><author>山田</author></record>
    ...
  </records>
</xml>
<table datasrc="#books">
  <thead>...</thead>
  <tbody>
    <tr>
      <td><span datafld="title"></span></td>
      <td><span datafld="author"></span></td>
    </tr>
  </tbody>
</table>
```

## 廃止の理由

- W3C / WHATWG で標準化されず、IE とその周辺 (ADO / MSHTML) に閉じた仕組みだった
- Data Island (`<xml>`) 自体が非標準で、HTML5 で排除された
- ADO Recordset は COM 前提で、ブラウザ外の依存 (DSO ActiveX) を抱えていた
- 宣言的バインディングの用途はモダンフレームワークで置き換え可能
- Chromium 版 Edge は `dataSrc` / `dataFld` / `dataFormatAs` / `recordset` プロパティを実装しない

## 現行標準での置き換え

- 標準の "宣言的データバインディング API" はない。以下のいずれかで代替する:
  1. JavaScript で配列を `map` し、`document.createElement` / `textContent` で DOM を手組み
  2. `<template>` 要素を複製して差し込む
  3. フレームワーク (React / Vue / Svelte / Lit など) に任せる
- データ取得は `fetch` + JSON に揃えるのが標準的 (XML Data Island は使わない)
- コード例: [`examples/2/`](examples/2/) (同じ書籍リストを `<template>` + `textContent` で描画)

```js
// 抜粋 (フルコードは examples/2/main.js)
for (const book of books) {
  const row = template.content.cloneNode(true)
  row.querySelector('.title').textContent = book.title
  row.querySelector('.author').textContent = book.author
  tbody.appendChild(row)
}
```

## 移行ノート

- `dataformatas="html"` でフィールドを HTML として流し込んでいた箇所は、現行では XSS リスクを考慮し `textContent` が基本。どうしても HTML を入れたい場合は信頼済みデータに限定して `innerHTML` (または Trusted Types) を使う
- `<table datasrc>` による自動行展開は標準にないため、JS で行を生成する必要がある
- 単一値の `<span datafld>` は `el.textContent = record[field]` に書き換える
- ADO Recordset API (`element.recordset.moveNext()` 等) への依存は、単純な配列イテレーションに置き換える
- 大規模画面であれば React / Vue などの採用を検討するのが現実的

## 参考

- MDN: [`<template>`: The Content Template element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)
- MDN: [`Node.textContent`](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- MDN: [`Document.createElement`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)
- Microsoft Learn (previous-versions): [`dataFld` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj160677(v=vs.85))
- Microsoft Learn (previous-versions): [`dataSrc` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj160680(v=vs.85))
- Microsoft Learn (previous-versions): [`dataFormatAs` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/jj160678(v=vs.85))
- Microsoft Learn (previous-versions): [`recordNumber` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752293(v=vs.85))
- Microsoft Learn (previous-versions): [Data Islands](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/ms762701(v=vs.85))
