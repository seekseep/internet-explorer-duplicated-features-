# style.setExpression / getExpression / removeExpression

> CSS プロパティに JS 式をバインドする IE 独自 API。現行では CSS `calc()` / CSS カスタムプロパティ + JS リスナーに置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE8 以降は非推奨、IE8 互換モード以下でのみ評価) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | CSS `calc()` / CSS カスタムプロパティ (`--var`) + イベントリスナー |

## 概要

`element.style.setExpression(propertyName, expressionString, language)` は、CSS プロパティの値を JS 式の結果に動的に連動させるための IE 独自 API。代表例は「ビューポートの幅に応じて要素幅を計算する」といったリアクティブなスタイル。`getExpression` でバインド中の式文字列を取得、`removeExpression` で解除できた。CSS 内の `expression(...)` 関数記法も同じ機能を提供していた。パフォーマンス悪化・セキュリティリスク (任意コード評価) により IE8 で非推奨となり、IE9 以降の標準モードでは評価されない。Chromium ベースの新 Edge には API 自体が存在しない。

## IE11 での使い方

- `element.style.setExpression(propName, exprString, 'JScript')` で式を登録
- `element.style.getExpression(propName)` で式文字列を取得
- `element.style.removeExpression(propName)` で解除
- CSS でも `width: expression(document.body.clientWidth / 2 + 'px')` のように書けたが IE8 標準モード以降は評価されない
- 式は要素のレイアウトやタイマー契機などで再評価される (具体的な再評価トリガーは仕様化されておらず、パフォーマンス問題の原因になっていた)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var box = document.getElementById('box')
box.style.setExpression('width', 'document.body.clientWidth / 2 + "px"', 'JScript')
```

## 廃止の理由

- 任意の JavaScript 文字列を CSS 経由で評価するためセキュリティリスクが高い (XSS 被害の拡張経路になりうる)
- 再評価のタイミングが不明瞭で、フレーム毎に何度も呼ばれることがありパフォーマンスが極端に悪かった
- 標準化される見込みがなく、IE8 で非推奨 → IE9 標準モード以降は評価停止 → 新 Edge で API 削除、という流れ
- 多くの用途は CSS `calc()`、メディアクエリ、カスタムプロパティ + JS で同等以上に実装可能

## 現行標準での置き換え

- **静的な計算**: CSS `calc()` で解決できるケースが多い (例: `width: calc(100% / 2 - 8px)`)
- **JS と連動が必要な場合**: CSS カスタムプロパティ (`--w`) を使い、`element.style.setProperty('--w', value)` で JS から値を供給、CSS 側では `width: var(--w)` のように消費する
- 再計算のトリガー (リサイズ、スクロール、入力) は自分で選べる: `resize` イベント、`ResizeObserver`, `requestAnimationFrame` など
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const box = document.getElementById('box')
function update() {
  box.style.setProperty('--w', document.body.clientWidth / 2 + 'px')
}
window.addEventListener('resize', update)
update()
```

## 移行ノート

- 「`calc()` で済む式」(百分率・固定値の四則演算) は最優先で `calc()` に置き換える
- JS の値が必要な式は、`--custom-property` に書き込んで CSS 側で `var()` で参照する形に分解すると、スタイル適用は CSS エンジンに任せられ、JS は値の更新だけに責務を絞れる
- 再評価のタイミングは明示的に管理する。多くは `resize` / `ResizeObserver` / `scroll` / 特定の入力イベントで十分
- `getExpression` で保存済みの式を読み戻しているコードは、JS 側の状態として式オブジェクトを自前で保持するように書き換える
- `expression(...)` 記法で書かれた CSS は標準 CSS としては無効なため、ビルド時/手動で除去する

## 参考

- MDN: [CSS `calc()`](https://developer.mozilla.org/en-US/docs/Web/CSS/calc)
- MDN: [Using CSS custom properties (variables)](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- Microsoft Learn (previous-versions): [`IHTMLStyle2::setExpression` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa768724(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLElement2::setExpression` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704038(v=vs.85))
- Microsoft Learn (previous-versions): [`IHTMLElement2::removeExpression` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa704032(v=vs.85))
