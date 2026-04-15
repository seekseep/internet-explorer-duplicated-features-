# `Enumerator`

> JScript 独自のコレクション走査オブジェクト。ActiveX コレクションを `atEnd()` / `moveNext()` / `item()` で列挙する。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (JScript のグローバル) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `for...of` / `Array.from()` / イテレータプロトコル |

## 概要

`Enumerator` は JScript 固有のグローバルコンストラクタで、`IEnumerable` を実装するオブジェクト (ActiveX の `Drives`、`FileSystemObject.Folders` 等) を走査するために提供された。VBScript の `For Each` に相当する存在で、通常のインデックスアクセスができないコレクションを 1 要素ずつ見る手段として使われた。JScript のドキュメント自体が「**後方互換性のためだけに提供される**」と明記している旧式 API。

## IE11 での使い方

- `new Enumerator(collection)` でラップし、`atEnd()` / `moveNext()` / `item()` で走査する
- `moveFirst()` で先頭に戻せる
- プロパティは一切なし
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var fso = new ActiveXObject('Scripting.FileSystemObject')
var e = new Enumerator(fso.Drives)
for (; !e.atEnd(); e.moveNext()) {
  var drive = e.item()
  // ...
}
```

## 廃止の理由

- JScript 固有のグローバルで、ECMAScript には存在しない
- Chromium ベースの Edge では `ReferenceError: Enumerator is not defined`
- ES2015 で `for...of` と iterable プロトコルが導入され、コレクション走査の標準手段が揃った
- そもそも `Enumerator` は ActiveX コレクションと対で使うものであり、ActiveX 非対応の Edge では用途が消滅

## 現行標準での置き換え

- 配列や `NodeList`、`Map`、`Set`、`Generator` など iterable なものは **`for...of`** でそのまま走査できる
- 一度配列に落としたい場合は **`Array.from(iterable)`** を使う
- 自前のコレクションには `[Symbol.iterator]()` を実装すれば同様に走査できる
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const drives = [
  { letter: 'C', name: 'SYSTEM' },
  { letter: 'D', name: 'DATA' },
]
for (const drive of drives) {
  // ...
}
```

## 移行ノート

- `new Enumerator(col)` + `for(; !e.atEnd(); e.moveNext()) e.item()` のイディオムは、コレクションが iterable なら丸ごと `for (const x of col)` に置き換えられる
- ActiveX コレクション (`Drives` / `Folders` / `Dictionary.Keys()` など) を列挙していた場合、対応するデータ取得経路そのものが消える。サーバサイドで同じ情報を取得し JSON で返す設計に切り替える
- `Array.from(nodeList)` / `[...nodeList]` のスプレッド構文でも同じことができる
- `moveFirst()` で走査を複数回繰り返していた場合は、一度配列化して `for...of` を複数回回すか、Generator で再生成する

## 参考

- Microsoft Learn (previous-versions): [Enumerator Object](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2010/x32bxwys(v=vs.100))
- MDN: [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- MDN: [`Array.from()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from)
