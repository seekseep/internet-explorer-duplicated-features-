# document.applets / document.plugins

> IE 時代の `<applet>` 列挙と NPAPI プラグイン列挙 API。Java アプレットは完全に廃止、NPAPI プラグインも現行 Edge では意味を持たない。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | `document.applets` は空コレクションを返す互換スタブ / `document.plugins` は `<embed>` コレクションとして再定義 / `navigator.plugins` は非推奨のハードコード値 |
| 置き換え | 直接の置き換えは存在しない (Java アプレット / NPAPI プラグインは Web プラットフォームから削除) |

## 概要

- `document.applets` は `<applet>` 要素 (Java アプレット) のコレクションを返す IE / 初期 HTML の API。Java アプレット自体が全ブラウザで削除されたため、現行仕様では「常に空の `HTMLCollection` を返す」プロパティとして obsolete セクションに残っているだけ。
- `document.plugins` は元々 NPAPI プラグイン列挙を意図した API だが、現行 HTML Standard では `document.embeds` と同じく `<embed>` 要素のコレクションを返すよう再定義されている。プラグイン検出の用途としては機能しない。
- `navigator.plugins` はインストール済みプラグインの列挙 API だったが、現行 Edge ではフィンガープリント対策としてハードコードされた固定値 (PDF ビューワ等) を返すのみで、実質的な用途は失われている。

Java アプレット / NPAPI プラグインという機構そのものが削除されているため、これらの API に対する「1 対 1 の置き換え」は存在しない。HTML コンテンツを埋め込む構造的な代替としては `<embed>` / `<object>` / `<iframe>` があるが、旧プラグイン API の機能をカバーするものではない。

## IE11 での使い方

- `document.applets` — `<applet>` 要素のライブコレクション。Java プラグインが有効なら `document.applets[0]` 経由で Java オブジェクトの public メソッドを呼べた
- `document.plugins` — IE では `<embed>` 要素のコレクション (embeds と同一)。IE/Netscape 互換の検出コードで使われた
- `navigator.plugins` — インストール済みプラグインを列挙 (IE ではほぼ空)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var applets = document.applets
var plugins = document.plugins
// IE で Java プラグインが入っていれば applets[0] のメソッドを呼べた
```

## 廃止の理由

- **Java アプレット**: すべての主要ブラウザで `<applet>` / NPAPI ベースの Java Plug-in サポートが削除済み。Oracle も Java Plug-in を廃止。HTML Standard の obsolete セクションで「`document.applets` は空の `HTMLCollection` を返す」と規定
- **NPAPI プラグイン**: Chromium が 2015 年に NPAPI サポートを撤廃。以降 Flash / Silverlight / Java などの旧型プラグイン機構は動かない
- **`navigator.plugins`**: フィンガープリントに悪用されることから、現行ブラウザは結果を固定値にハードコード

## 現行標準での置き換え

- 1 対 1 の置き換えは**存在しない**。Java アプレットや NPAPI プラグインを使っていた機能は、別のアーキテクチャ (WebAssembly / JavaScript / Native Messaging / サーバ側処理 など) に移行する必要がある
- 埋め込みコンテンツの構造としては以下が相当:
  - `<applet>` → 廃止。Java UI は Web アプリとして書き直すのが基本方針
  - `<embed>` / `<object>` は残っているが、`application/x-*` 系のプラグイン MIME を処理するブラウザは無い。PDF など一部の組み込みビューワのみが動く
- 機能検出としては `'applets' in document` は依然 `true` (空コレクションがあるため)。実際に中身があるかは `document.applets.length === 0` で確認する
- PDF の埋め込みビュー判定には `Navigator.pdfViewerEnabled` を使う (`navigator.plugins` は使わない)
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
// document.applets は常に空。NPAPI プラグインも存在しない。
console.log('applets.length =', document.applets.length) // 0
console.log('plugins.length =', document.plugins.length) // ページ内の <embed> 数
console.log('pdfViewerEnabled =', navigator.pdfViewerEnabled)
```

## 移行ノート

- **Java アプレット前提のコードは機能自体を再設計する必要がある**。`document.applets[0].someJavaMethod()` のようなブリッジは動かない
- `document.plugins` で NPAPI プラグインを検出していたコードは削除する。現行では `<embed>` のコレクションしか返らない
- `navigator.plugins` でブラウザ / PDF 機能を判定しているコードは `navigator.pdfViewerEnabled` などの個別 API に置き換える
- フィーチャーディテクションは「API の存在」ではなく「コレクションが空でないか」「別の標準 API が存在するか」で行う

## 参考

- MDN: [`Document.applets`](https://developer.mozilla.org/en-US/docs/Web/API/Document/applets)
- MDN: [`Document.plugins`](https://developer.mozilla.org/en-US/docs/Web/API/Document/plugins)
- MDN: [`Navigator.plugins`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/plugins)
- HTML Standard (obsolete): [`document.applets`](https://html.spec.whatwg.org/multipage/obsolete.html#dom-document-applets)
- Microsoft Learn (previous-versions): [`applets Property`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa209144(v=office.11))
- Microsoft Learn (previous-versions): [`plugins Property`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa171688(v=office.11))
- Microsoft Learn (previous-versions): [`IHTMLDocument2 Object`](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2003/aa219325(v=office.11))
