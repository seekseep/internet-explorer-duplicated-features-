# IE 独自の要素プロパティ (canHaveHTML / isTextEdit / outerText / tagUrn / scopeName / uniqueID)

> `IHTMLElement` / `IHTMLElement2` 系で公開されていた IE 固有の要素プロパティ群。大半は標準化されずに Edge (Chromium) で削除された。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 全て利用可 |
| Edge (Chromium) | `outerText` 以外は削除。`outerText` は標準化されたが setter の挙動が異なる |
| 置き換え | 下記「現行標準での置き換え」参照 |

## 概要

IE 時代、要素を調べる / 識別するために非標準プロパティが数多く生えていた。このドキュメントでは特に移行で引っかかりやすい以下の 6 つを一括で扱う。

| プロパティ | IE での意味 | Edge (Chromium) |
| --- | --- | --- |
| `element.canHaveHTML` | 要素が子要素としてリッチ HTML を含められるか (`true`/`false`) | 削除 |
| `element.isTextEdit` | `createTextRange()` を呼べる要素か (`true`/`false`) | 削除 (`TextRange` 自体が削除) |
| `element.outerText` | getter は innerText 相当、setter は **要素自身をテキストに置換** | 標準化済。getter は同じ、setter は要素置換として HTML 標準にも取り込まれた |
| `element.tagUrn` | 要素に紐づく XML 名前空間の URN | 削除 |
| `element.scopeName` | 要素のタグ名に付いた名前空間プレフィックス (`"HTML"` / 独自名) | 削除 |
| `element.uniqueID` | IE が要素ごとに生成する一意 ID 文字列 (`"ms__id3"` など) | 削除 |

## IE11 での使い方

- いずれも DOM 要素上の IE 独自プロパティとして直接参照・代入
- `uniqueID` は参照するたびに同じ値を返し、IE が自動的に一意性を保証
- `scopeName` / `tagUrn` は XML Namespace と組み合わせた HTC / VML 用途で意味を持った
- `outerText` への代入は、**要素自身** をテキストノードに置き換える破壊的操作
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
log('canHaveHTML = ' + el.canHaveHTML)
log('isTextEdit  = ' + el.isTextEdit)
log('scopeName   = ' + el.scopeName)
log('tagUrn      = ' + el.tagUrn)
log('uniqueID    = ' + el.uniqueID)
```

## 廃止の理由

- いずれも W3C / WHATWG 標準に取り込まれず、IE 独自のまま残っていた
- `canHaveHTML` / `isTextEdit` は `contentEditable` や `TextRange` など IE 独自のテキスト編集スタックと紐づいた API で、`TextRange` ごと廃止
- `scopeName` / `tagUrn` は HTC / Behaviors / VML といった IE 固有の XML 名前空間拡張のための情報で、これらが廃止された時点で不要に
- `uniqueID` は自動 ID 採番の用途だが、現代では `crypto.randomUUID()` 等で代替可能
- `outerText` は HTML Living Standard で「要素を置換する setter」として標準化され、Edge / Chrome / Firefox で動くようになった

## 現行標準での置き換え

- `canHaveHTML` → 要素の種別で自前判定。`<input>` / `<img>` / `<br>` など Void elements は HTML を持てない。必要なら `element.tagName` で判定テーブルを作る
- `isTextEdit` → `TextRange` ごと廃止。テキスト編集は `Selection` / `Range` / `contentEditable` を使う
- `outerText` → 現行標準でも同名で使えるが、**setter は要素自体を置換する**点はブラウザ間で同等。getter/setter を使うコードは基本そのままで良い (ただし `innerText` との違いを理解していることが前提)
- `tagUrn` → 標準に同等品はない。XML 名前空間は `element.namespaceURI` で取得できる
- `scopeName` → `element.prefix` (DOM Level 2) で同様の情報が取れる (HTML 文書内の通常要素は `null`)
- `uniqueID` → `crypto.randomUUID()` か自前のカウンタで採番して `element.id` に代入
- コード例: [`examples/2/`](examples/2/) (同じく「要素を調べてプロパティを一覧表示し、無ければ代替値を出す」)

```js
// 抜粋 (フルコードは examples/2/main.js)
const info = {
  canHaveHTML: 'canHaveHTML' in el ? el.canHaveHTML : !VOID_TAGS.has(el.tagName),
  namespaceURI: el.namespaceURI,
  prefix: el.prefix,
  uniqueId: el.id || (el.id = `uid-${crypto.randomUUID()}`),
}
```

## 移行ノート

- 既存コードが `if (el.isTextEdit)` のように機能検出していた場合、Edge では常に `undefined` になる点に注意 (条件を満たすことはない)
- `uniqueID` に依存した DOM キー管理 (例: `ms__idN` を Map のキーにする) は、新規に `crypto.randomUUID()` を振るか `WeakMap` に置き換える
- `outerText` は getter/setter とも現行標準に残っているため、**明示的な書き換えは不要だが、挙動の理解が必要**。`innerText` と混同しないこと
- `scopeName` / `tagUrn` は HTC / VML を捨てる時点で参照箇所も併せて削除可能
- 機能検出で `'uniqueID' in el` のような判定が残っていると Edge 側で意図せず falsy に倒れるため、フォールバック実装を用意しておく

## 参考

- MDN: [`HTMLElement.outerText`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/outerText)
- MDN: [`Element.namespaceURI`](https://developer.mozilla.org/en-US/docs/Web/API/Element/namespaceURI)
- MDN: [`Element.prefix`](https://developer.mozilla.org/en-US/docs/Web/API/Element/prefix)
- MDN: [`Crypto.randomUUID`](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID)
- Microsoft Learn (previous-versions): [`IHTMLElement` interface](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752279(v=vs.85))
- Microsoft Learn (previous-versions): [`outerText` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752327(v=vs.85))
- Microsoft Learn (previous-versions): [`scopeName` property (Internet Explorer)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ms534388(v=vs.85))
- Microsoft Learn (previous-versions): [`uniqueID` property (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa752549(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLElementDefaults` interface (`canHaveHTML` ほか)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703915(v=vs.85))
