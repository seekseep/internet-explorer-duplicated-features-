# `ScriptEngine()` / `ScriptEngineMajorVersion()` / `ScriptEngineMinorVersion()` / `ScriptEngineBuildVersion()`

> JScript エンジンの名前とバージョンを取得するグローバル関数群。IE / WSH 専用で ECMAScript には存在しない。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (JScript エンジンが搭載されているため) |
| Edge (Chromium) | 廃止 / 削除 (Edge は V8 を採用し、JScript エンジン自体が非搭載) |
| 置き換え | なし (現行 JavaScript にエンジン内省 API は存在しない) |

## 概要

`ScriptEngine()` は実行中のスクリプトエンジン名 (JScript の場合は常に `"JScript"`) を返すグローバル関数。`ScriptEngineMajorVersion()` / `ScriptEngineMinorVersion()` / `ScriptEngineBuildVersion()` はそれぞれメジャー・マイナー・ビルド番号を整数で返す。古典 ASP・WSH・IE 上で JScript と VBScript を相互運用する場面で、エンジン差分を判定する用途に使われた。

## IE11 での使い方

- 4 つとも引数なしのグローバル関数として呼び出す
- `ScriptEngine()` の戻り値は文字列 (`"JScript"`)。それ以外は整数
- 典型例: `"JScript 5.8.29104"` のようなバージョン文字列の組み立て
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var line =
  ScriptEngine() +
  ' ' +
  ScriptEngineMajorVersion() +
  '.' +
  ScriptEngineMinorVersion() +
  '.' +
  ScriptEngineBuildVersion()
```

## 廃止の理由

- JScript / VBScript 向けの独自関数で、ECMAScript にも Web 標準にも存在しない
- Chromium ベースの Edge は V8 エンジンを採用しており、そもそも JScript エンジンが載っていない
- 呼び出すと `ReferenceError: ScriptEngine is not defined` で失敗する
- エンジン固有の分岐は機能検出に比べて壊れやすく、ブラウザ判定アンチパターンと同じ問題を抱える

## 現行標準での置き換え

- **直接的な置き換えは存在しない**。現行 JavaScript にエンジン名 / バージョンを取得する標準 API はない
- どうしてもエンジンを区別したい場合は User-Agent 文字列 (`navigator.userAgent`) から推定する以外ないが、UA 文字列は固定化・偽装が進んでおり推奨されない
- 分岐の意図が「特定機能の有無」なら機能検出に置き換える (`'structuredClone' in window` 等)
- コード例: [`examples/2/`](examples/2/) — 欠如を検出して穏やかに縮退する例

```js
// 抜粋 (フルコードは examples/2/main.js)
const hasLegacyScriptEngine = typeof ScriptEngine === 'function'
log.textContent = hasLegacyScriptEngine
  ? `Legacy: ${ScriptEngine()}`
  : 'ScriptEngine() is not available in this browser'
```

## 移行ノート

- `ScriptEngine*` を参照しているコードは **そのまま動かない** (`ReferenceError`)。まず `typeof ScriptEngine === 'function'` でガードを入れてから削除計画を立てる
- バージョン分岐しているロジックは「IE 以外の経路」だけを残し、IE 分岐を捨てる
- ログに `"JScript x.y.z"` を埋め込んでいた場合は、`navigator.userAgent` への置き換えを検討する (ただし UA は参考情報に留める)
- グローバル名前空間の関数呼び出しのため、`window.ScriptEngine` と同義。両表記を grep で探す

## 参考

- Microsoft Learn (.NET API): [`GlobalObject.ScriptEngine` Method (`Microsoft.JScript`)](https://learn.microsoft.com/en-us/dotnet/api/microsoft.jscript.globalobject.scriptengine?view=netframework-4.8.1)
- Microsoft Learn (previous-versions): [JScript Reference](https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2010/x85xxsf4(v=vs.100))
- MDN: [`Navigator.userAgent`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgent) (エンジン判定の代替の最終手段としての参考)
