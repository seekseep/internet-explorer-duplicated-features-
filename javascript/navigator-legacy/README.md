# `navigator` レガシー拡張プロパティ群

> `navigator.userProfile` / `cpuClass` / `appMinorVersion` / `browserLanguage` / `userLanguage` / `systemLanguage` — IE 独自の `Navigator` 拡張プロパティ群。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (一部は IE7 時点で既に obsolete 扱い) |
| Edge (Chromium) | 廃止 / 削除 (`undefined` を返す) |
| 置き換え | `navigator.language` / `navigator.languages` (言語系のみ)。他は代替なし |

## 概要

`Navigator` オブジェクトには、IE が独自拡張した以下のプロパティが載っていた。言語取得系はブラウザ UI 言語や OS 言語を細かく取得するために、その他は OS / ブラウザ内部情報を公開するために使われていた。

| プロパティ | 内容 | 現行相当 |
| --- | --- | --- |
| `userProfile` | `vCard` スキーマ経由でユーザプロファイルにアクセスする `IHTMLOpsProfile` オブジェクト | なし (IE7 で既に obsolete) |
| `cpuClass` | CPU アーキテクチャ (`"x86"` / `"Alpha"` 等) | なし (フィンガープリント懸念) |
| `appMinorVersion` | アプリのマイナーバージョン | なし (`userAgent` から推定可能だが非推奨) |
| `browserLanguage` | OS (または IE の UI) の言語 | `navigator.language` |
| `userLanguage` | ユーザが Regional Options で設定した言語 | `navigator.language` / `navigator.languages` |
| `systemLanguage` | OS インストール時の言語 | `navigator.language` (近似) |

## IE11 での使い方

- すべて `navigator.xxx` の形で同期的にアクセス
- `userProfile.addReadRequest / doReadRequest / getAttribute` の 3 点セットで vCard 項目 (`vCard.DisplayName` など) を要求 → 読み取り
- 言語系は BCP 47 ではなく小文字コード (`"ja"`, `"en-us"`) を返すことが多い
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var lang =
  navigator.userLanguage || navigator.browserLanguage || navigator.systemLanguage
var cpu = navigator.cpuClass
```

## 廃止の理由

- `userProfile` は IE7 時点で既に obsolete と明示されていた旧 API。vCard 連携という発想自体が廃れた
- `cpuClass` / `appMinorVersion` は端末フィンガープリントにつながるため標準化されず、プライバシー観点で縮小方向に進んだ
- `browserLanguage` / `userLanguage` / `systemLanguage` は HTML 標準の `navigator.language` / `navigator.languages` に集約された
- IE 独自プロパティを残しても現行ブラウザには存在しないため、OR フォールバックのコード片が延々と残るアンチパターンになっていた

## 現行標準での置き換え

- 言語取得は **`navigator.language`** (最優先言語、BCP 47) と **`navigator.languages`** (優先順配列) の 2 本に集約
- `languagechange` イベントで言語設定変更を検知できる
- `cpuClass` / `userProfile` / `appMinorVersion` に対応する標準 API は **存在しない**。UA クライアントヒント (`navigator.userAgentData`) で一部情報 (プラットフォーム) は取れるが、CPU クラスは取れない
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const primary = navigator.language
const preferred = navigator.languages
```

## 移行ノート

- `navigator.userLanguage || navigator.browserLanguage || navigator.systemLanguage` というフォールバックチェーンは、**丸ごと `navigator.language` に置換** できる
- `navigator.languages` は配列なので、既存コードが文字列前提なら `navigator.languages[0]` を使うか `navigator.language` を使う
- 戻り値の形式差に注意: IE は `"en-us"` のように全小文字を返すことがあり、現行は `"en-US"` のように地域部が大文字。大文字小文字を区別する比較や `switch` 文は要見直し
- `cpuClass` を使ってアーキテクチャ分岐していたコードは「動作しないコード」である可能性が高い (IE9 時点で obsolete)。UA Client Hints (`navigator.userAgentData.getHighEntropyValues(['architecture'])`) に切り替えるか、そもそもサーバ側で UA を解釈する設計にする
- `userProfile.getAttribute('vCard.Email')` のようなプロフィール取得は、現行では `<input type="email" autocomplete="email">` + ブラウザのオートフィルに任せる
- `appMinorVersion` 参照は削除し、UA パースが必要なら `ua-parser-js` 等のライブラリをサーバ側で使う

## 参考

- MDN: [`Navigator.language`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/language)
- MDN: [`Navigator.languages`](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/languages)
- Microsoft Learn (previous-versions): [`browserLanguage` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703719(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLOpsProfile` interface (`navigator.userProfile`)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa769171(v=vs.85))
- Microsoft Learn (previous-versions): [`cpuClass` Property (`clientCaps`)](https://learn.microsoft.com/en-us/previous-versions/ms531090(v=vs.85))
- Microsoft Learn (previous-versions): [`appMinorVersion` property](https://learn.microsoft.com/en-us/previous-versions/hh869353(v=vs.85))
