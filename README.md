# internet-explorer-duplicated-features

Internet Explorer 11 (IE の最終版) で利用できたが、現行の Microsoft Edge (Chromium) では廃止 / 削除された機能を調査し、最新ブラウザで動かすための置き換え実装をまとめるリポジトリ。

## 目的

- IE11 で動いていた古いコードを Edge に移行するための指針を提供する
- 廃止された機能ごとに「元の実装」と「現行標準 API による置き換え」をコード例で示す

## 対象スコープ

現時点の対象は **JavaScript のみ**。`html/` / `css/` は将来拡張用の枠で、本プロジェクトでは扱わない。詳細は [AGENTS.md](AGENTS.md) を参照。

## ドキュメントの書き方

各機能のドキュメントは `AGENTS.md` のテンプレートに従う。新しく追加する際はまず [AGENTS.md](AGENTS.md) を参照。

## ディレクトリ

- [AGENTS.md](AGENTS.md) — ドキュメント規約とテンプレート
- [javascript/](javascript/) — 廃止された JS 機能ごとのドキュメントとサンプル
  - [javascript/README.md](javascript/README.md) — 一覧
# internet-explorer-duplicated-features-
