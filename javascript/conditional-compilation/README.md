# Conditional Compilation (`/*@cc_on @*/`, `@_jscript`, `@_jscript_version`)

> JScript の条件付きコンパイル プリプロセッサ。IE 専用コードを実行時に分岐するために使われた。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | IE10 以前の互換モードでのみ利用可 (IE11 Standards モードでは無効) |
| Edge (Chromium) | 廃止 / 削除 (プリプロセッサ機構ごと非搭載) |
| 置き換え | なし (代替は機能検出 `if ('X' in window)`) |

## 概要

条件付きコンパイルは JScript 固有のプリプロセッサで、`/*@cc_on ... @*/` や `/*@if ... @*/` を JavaScript のコメント内に埋め込むことで、対応エンジン (IE / Windows Script Host) でのみそのブロックを実行させる仕組み。非対応ブラウザからはコメントとして無視される点を利用し、「IE のみで動くコード」「IE のバージョン別に分岐するコード」を書くために多用された。

主に参照される変数:

- `@_jscript` — JScript 上で実行されているかを示す真偽値 (常に `true`)
- `@_jscript_version` — JScript エンジンのバージョン番号 (例: `5.8`)

## IE11 での使い方

- `@cc_on` を宣言するとそれ以降のコメント内プリプロセッサ指令が有効化される
- `@if (expr) ... @else ... @end` でコンパイル時 (正確にはパース時) 分岐を記述する
- `@_jscript_version >= 5.8` のように JScript バージョンで分岐できる
- IE11 Standards モードでは無効化され、条件ブロックは単なるコメントとして扱われる
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
/*@cc_on
  document.getElementById('log').innerText =
    'IE JScript ' + @_jscript_version + ' detected'
@*/
```

## 廃止の理由

- JScript 独自仕様で、ECMAScript にも HTML 仕様にも定義がない
- IE11 Standards モードで既に無効化され、Chromium ベースの Edge では JScript エンジン自体が非搭載
- プリプロセッサによる分岐は実行時の機能検出より壊れやすく、ブラウザ判定アンチパターンの温床になっていた

## 現行標準での置き換え

- 現行の JavaScript にプリプロセッサは存在しない。ビルド時の分岐が必要なら Babel / Vite などのツールチェーンで実現する
- ブラウザ差を埋めたい場合は **機能検出** を使う: `if ('fetch' in window)` / `typeof X === 'function'` など
- IE か否かを判定したいユースケースは、そもそも IE サポートを外せば不要になる
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const supportsFetch = 'fetch' in window
document.getElementById('log').textContent = supportsFetch
  ? 'fetch is available'
  : 'fetch is not available — consider a fallback'
```

## 移行ノート

- `/*@cc_on ... @*/` で囲まれた IE 専用コードは、現行ブラウザでは単なるコメントとして無視されるため、Edge 上で「何も起きない」挙動になる。不具合として現れないまま機能が欠落するので grep で洗い出す
- `@_jscript_version` でバージョン分岐している箇所は「常に非 IE 経路」を取るように書き換える (IE 分岐は削除)
- `@cc_on` を使って `try`/`catch` 的に IE 判定していたコード (`/*@cc_on ... var isIE = true; @*/`) は、残っていても現行ブラウザでは `isIE` が `undefined` になる。明示的に削除する
- 機能検出に置き換える際は「その機能が存在するか」を問う (`'IntersectionObserver' in window` 等)。ブラウザ名判定は避ける

## 参考

- Microsoft Learn (previous-versions): [Conditional Compilation (Windows Scripting - JScript)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/121hztk3(v=vs.84))
- Microsoft Learn (previous-versions): [Conditional Compilation Statements](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2008/7kx09ct1(v=vs.90))
- Microsoft Learn (previous-versions): [Conditional Compilation Variables](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2010/7142yyxw(v=vs.100))
