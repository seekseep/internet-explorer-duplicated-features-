# `VBArray`

> Visual Basic の Safe Array (`SAFEARRAY`) を JScript からラップして読み取るためのコンストラクタ。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (JScript 5.x のグローバルオブジェクトとして提供) |
| Edge (Chromium) | 廃止 / 削除 (そもそも ActiveX が無く、Safe Array と接する機会がない) |
| 置き換え | なし (ActiveX / VBScript 依存の機能ごと廃止) |

## 概要

`VBArray` は、`ActiveXObject` 越しに VBScript や COM コンポーネントから渡される Safe Array (`SAFEARRAY`) を JScript で扱うためのラッパ。読み取り専用で、`.dimensions()` / `.lbound(dim)` / `.ubound(dim)` / `.getItem(...indexes)` / `.toArray()` といったメソッドで多次元データを JScript 配列に変換できた。典型的には `Scripting.Dictionary` や Word/Excel の COM オートメーションとの相互運用で使われた。

## IE11 での使い方

- `new VBArray(safeArray)` で Safe Array をラップする (`safeArray` は ActiveX 等から得た値)
- `toArray()` で 1 次元の JScript 配列に変換できる
- 多次元の場合は `dimensions()` で次元数を取り、`lbound` / `ubound` / `getItem` を組み合わせて走査する
- IE では ActiveX が有効な環境 (イントラネットや信頼済みサイト) でのみ実質的に動作する
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var dict = new ActiveXObject('Scripting.Dictionary')
dict.add('a', 1)
dict.add('b', 2)
var keys = new VBArray(dict.Keys()).toArray()
```

## 廃止の理由

- Chromium ベースの Edge は ActiveX をサポートしないため、Safe Array と接する場面自体が存在しない
- `VBArray` は JScript 固有のグローバル。ECMAScript / Web 標準には存在しない
- JScript エンジン自体が Edge には載っていない

## 現行標準での置き換え

- **直接の置き換えは存在しない**。ActiveX オートメーション経由で Office / 外部 COM を呼ぶユースケース自体が Web から失われた
- サーバ経由で同等データを取得する (例: Excel ファイルをバックエンドで処理し JSON を返す) 方向に作り直す
- もしどうしても Windows 統合が必要なら、Edge WebView2 + ネイティブホスト + `postMessage` に移行する
- コード例: [`examples/2/`](examples/2/) — `ActiveXObject` / `VBArray` の不在を検出して穏やかに縮退する例

```js
// 抜粋 (フルコードは examples/2/main.js)
if (typeof ActiveXObject === 'undefined' || typeof VBArray === 'undefined') {
  log.textContent = 'ActiveX / VBArray is not available — use a server-side data source instead'
}
```

## 移行ノート

- `VBArray` と `ActiveXObject` はほぼセットで現れる。どちらか片方を検索すれば移行対象の呼び出し箇所を一括で洗い出せる
- `new VBArray(x).toArray()` の結果は普通の JavaScript 配列として扱われていたはずなので、置き換え先のデータ (JSON fetch 等) を同じ形に揃えると呼び出し側の書き換えが最小で済む
- 多次元 Safe Array を使っていた場合は、JSON でネストした配列に置き換える
- Edge Chromium 上でコードがそのまま通るとしても (文字列として参照していないコードパスがあれば)、`VBArray is not defined` / `ActiveXObject is not defined` で `ReferenceError` になる。`typeof` ガードで事前に防ぐ

## 参考

- Microsoft Learn (previous-versions): [Objects (Visual Studio - JScript)](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2010/ye921ye4(v=vs.100)) (VBArray を含む JScript オブジェクト一覧)
- Microsoft Learn (.NET API): [`VBArrayObject` Class (`Microsoft.JScript`)](https://learn.microsoft.com/en-us/dotnet/api/microsoft.jscript.vbarrayobject?view=netframework-4.8.1)
- Microsoft Learn (archive): [HOWTO: Convert between JScript Array and VB Safe Array](https://learn.microsoft.com/en-us/archive/blogs/david.wang/howto-convert-between-jscript-array-and-vb-safe-array)
