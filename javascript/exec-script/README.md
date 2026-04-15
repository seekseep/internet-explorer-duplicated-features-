# `window.execScript`

> IE の独自グローバルメソッド。文字列を JScript / VBScript として実行する。標準の `eval` に置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | IE10 以前は利用可。IE11 で非推奨、`eval` への移行が案内された |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `eval()` (または `Function` コンストラクタ) ※利用自体が非推奨 |

## 概要

`window.execScript(code, language)` は、文字列として渡したスクリプトを指定言語で実行する IE 独自のメソッド。第 2 引数 `language` には `"JScript"` (既定) や `"VBScript"` が渡せ、JScript から VBScript の `MsgBox` などを呼び出す裏道として使われた。実行されたスクリプトは呼び出し元のグローバル変数にアクセスできる。

## IE11 での使い方

- `window.execScript(code[, language])` で呼び出す
- `language` を省略すると JScript として実行される
- 戻り値は `undefined` (常に `null` / 未定義)
- 実行スコープは呼び出し元のグローバルスコープ。ローカル変数には触れない
- IE11 の互換情報では「`eval` を使うこと」と明記されている
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
window.execScript('var result = 1 + 2; document.getElementById("log").innerText = result', 'JScript')
```

## 廃止の理由

- ECMAScript / Web 標準に存在しない IE 独自 API
- IE11 の "Compatibility changes" で標準の `eval` を使うよう案内され、Chromium ベースの Edge では削除
- `language` による VBScript 実行は IE 以外で成立しない機能であり、相互運用性の障害だった
- 任意文字列の実行という性質上、XSS の攻撃面としても扱いづらい

## 現行標準での置き換え

- `eval(code)` で同等の動作が得られる (グローバルスコープで実行したい場合は `(0, eval)(code)` のようにインダイレクト呼び出しにする)
- より限定的に関数化したい場合は `new Function('return (' + code + ')')()` を使う。`eval` よりスコープが切れて安全
- **ただし、いずれも任意コード実行であり本番コードでは避ける**。入力元が信頼できない場合は使用しない
- VBScript 実行の置き換えは存在しない (JS 単独で書き直す)
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const code = 'const result = 1 + 2; document.getElementById("log").textContent = result'
// eval は可能なら避ける。ここでは execScript と同じユースケースを示すための最小例。
eval(code)
```

## 移行ノート

- `window.execScript("...", "JScript")` は単純に `eval("...")` に置換できる
- `window.execScript("...", "VBScript")` は VBScript を伴うため機械的な置き換えはできない。対象ロジックを JavaScript で再実装する
- `execScript` はグローバルスコープで評価される。関数内で `eval(code)` に置き換えるとローカルスコープで評価されてしまう点に注意 (挙動を完全一致させたい場合はインダイレクト `eval`: `(0, eval)(code)`)
- `execScript` の戻り値は常に未定義だったので、戻り値を使っているコードは存在しないはず。`eval` は最後の式の値を返すので、戻り値に依存しなければ差分は発生しない
- セキュリティ観点では、`eval` / `Function` も任意コード実行なので、Content Security Policy (`unsafe-eval` を外す方向) と相性が悪い。テンプレート評価などの用途であれば専用のテンプレートエンジンに置き換えるのが望ましい

## 参考

- MDN: [`eval()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/eval)
- MDN: [`Function()` constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/Function)
- Microsoft Learn (previous-versions): [`execScript` method (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa741364(v=vs.85))
