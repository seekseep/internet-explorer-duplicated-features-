# AGENTS — ドキュメント規約

このリポジトリは、**Internet Explorer 11** (IE の最終版) で利用可能だったが現行の **Microsoft Edge (Chromium)** では廃止された機能について、元の使い方と現行標準での置き換えをまとめる。

このファイルは、各ドキュメントの「完成例」と書き方のルールを定義する。

---

## 1. 対象ブラウザ

| 区分 | ブラウザ | バージョン |
| --- | --- | --- |
| 旧 | Internet Explorer | 11 (最終版) |
| 新 | Microsoft Edge (Chromium) | 最新安定版 |

調査・記述は上記 2 つの環境での挙動差のみを扱う。Edge Legacy (非 Chromium 版) や他ブラウザの差異はスコープ外。

## 2. 対象スコープ

トップレベルは技術種別でディレクトリを分ける。**現時点で対象とするのは `javascript/` のみ**。`html/` と `css/` は将来の拡張余地として構造上予約するが、本プロジェクトでは扱わない。

| ディレクトリ | 対象 | 現時点の扱い |
| --- | --- | --- |
| `javascript/` | JavaScript API (DOM / BOM / 言語機能) | **対象** |
| `html/` | HTML 要素・属性 | 対象外 (将来用) |
| `css/` | CSS プロパティ・セレクタ | 対象外 (将来用) |

## 3. ディレクトリ構造

```
.
├── AGENTS.md                   # このファイル
├── README.md                   # リポジトリ概要
└── javascript/
    ├── README.md               # JS 廃止 API 一覧
    └── <feature-name>/         # 機能 1 つにつき 1 ディレクトリ (kebab-case)
        ├── README.md           # この機能のドキュメント本体
        └── examples/
            ├── 1/              # 元の IE 実装
            │   ├── index.html
            │   └── main.js
            └── 2/              # 現行標準での置き換え
                ├── index.html
                └── main.js
```

- `<feature-name>` は kebab-case。MDN や仕様書での名称を優先 (例: `showModalDialog` → `show-modal-dialog`)。
- `examples/1/` が **元の IE 実装**、`examples/2/` が **置き換え実装** で固定。
- HTML / CSS / JS / JSON / MD は Prettier の設定に従う。

## 4. 調査方針 (信頼できる情報源)

### 4.1. 現行 (Edge Chromium) 側

| 優先 | ソース | 役割 |
| --- | --- | --- |
| 1 | **MDN Web Docs** (`developer.mozilla.org`) | 第一情報源。API リファレンス・互換表・非推奨注記 |
| 2 | WHATWG / W3C 仕様 | MDN で解釈が揺れたときの一次仕様 (HTML Living Standard 等) |

### 4.2. IE11 側

| 優先 | ソース | 役割 |
| --- | --- | --- |
| 1 | **Microsoft Learn `previous-versions/`** (旧 MSDN、例: `learn.microsoft.com/en-us/previous-versions/ms536759(v=vs.85)`) | IE 独自 API の一次資料 |
| 2 | **Microsoft Learn `/internet-explorer/ie-developer/`** | IE9〜11 向けに整理された開発者ドキュメント (ms 番号不要) |
| 3 | **MDN の "Deprecated" / "Non-standard" 注記** | 廃止理由・時期のサマリ |
| 4 | **Web Archive** (`web.archive.org`) の旧 `msdn.microsoft.com` | 1〜3 がリンク切れ/欠落した時のフォールバック |

補助として `caniuse.com` を「廃止状況の裏取り」に使う (一次資料にはしない)。

### 4.3. `ms######(v=vs.85)` ページの見つけ方

旧 MSDN の ID から名前へたどる索引は公開されていない。実用的には以下で当てる:

1. **Google site 検索** — `site:learn.microsoft.com/en-us/previous-versions/ "<API 名>"`
2. **MDN のページ下部 "See also" の外部リンク**
3. **`/internet-explorer/ie-developer/` を先に引いてそこからリンクを踏む**
4. **Web Archive** で旧 `msdn.microsoft.com/<API 名>` を検索

### 4.4. 参照の記載ルール

- 各機能の README の `## 参考` には **MDN と Microsoft Learn (previous-versions か ie-developer) の 2 本を必須** で記載する
- Web Archive を使った場合は「一次資料が 404 だったため Archive を採用」と明記する
- `v=vs.85` などのバージョントークンはそのまま保持する (短縮しない)

## 5. ドキュメントのテンプレート (完成例)

以下を各機能の `javascript/<feature-name>/README.md` の雛形とする。

````markdown
# <機能名>

> 一行概要。何をする機能か。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `<標準 API 名>` |

## 概要

何を解決していたか、どういう場面で使われていたかを 2〜5 行で説明する。

## IE11 での使い方

- 呼び出し方法、引数、戻り値の要点
- 固有の挙動 (モーダル的、同期的、など) があれば明記
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
window.showModalDialog('child.html', null, 'dialogWidth:400px;dialogHeight:300px')
```

## 廃止の理由

- Edge / 標準仕様での扱い (削除された時期、削除理由)
- 参考リンク (MDN / Microsoft Learn / W3C / WHATWG)

## 現行標準での置き換え

- 使う標準 API とその理由
- 振る舞いの差分 (同期 → 非同期、モーダル性、戻り値の返し方 など)
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const dialog = document.querySelector('dialog')
dialog.showModal()
```

## 移行ノート

- 既存コードを置き換える際の注意点 (戻り値の取り回し、await が必要になる、など)
- 完全互換が取れない場合は、どこが取れないかを明記

## 参考

- MDN: <URL>
- Microsoft Learn: <URL>
- 仕様: <URL>
````

## 6. サンプルコードのルール

- `examples/1/` と `examples/2/` は **同じユースケース** を実装すること (比較のため)
- いずれも単体の静的ファイルで動くようにする。ビルド手順を必要としない
- `index.html` から `main.js` を読み込む形式を基本とする
- 外部 CDN への依存は避け、自己完結させる
- IE11 専用の実装 (`examples/1/`) は Edge で動かなくてよい。現行実装 (`examples/2/`) は Edge 最新で動くこと

## 7. 新しい廃止機能を追加する手順

1. `javascript/<feature-name>/` を作成
2. `javascript/<feature-name>/README.md` を上記テンプレートで埋める
3. `javascript/<feature-name>/examples/1/` に IE11 での元の実装を作成
4. `javascript/<feature-name>/examples/2/` に現行標準での置き換え実装を作成
5. `javascript/README.md` の一覧に行を追記
6. `npm run check` で Prettier を通過することを確認

## 8. フォーマッタ

Prettier を使用する。設定はリポジトリ直下の `.prettierrc.json` / `.prettierignore` を参照。

```sh
npm install        # 初回
npm run check      # 差分確認
npm run format     # 自動整形
```

対象拡張子: `.html` / `.md` / `.css` / `.js` / `.json`

---

## 完成例 (参考)

`javascript/show-modal-dialog/` がこのリポジトリにおける完成例。新しく追加する際はこのディレクトリ構成と `README.md` の書き方を参照する。
