# runtimeStyle

> IE 独自の「インラインより優先される一時的なスタイル」書き込みオブジェクト。現行では `element.style.*` への直接代入で置き換える。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `element.style.*` への直接代入 (必要に応じて元値を退避) |

## 概要

`element.runtimeStyle` は IE がサポートしていた書き込み専用に近いスタイルオブジェクトで、ここに設定した値はインライン `style` 属性や CSS ルールより **優先** して反映される。`style` 属性を汚さずに一時的な見た目を上書きしたい (ホバー風のハイライト、ドラッグ中の色付けなど) 場面で使われた。Chromium ベースの新 Edge では削除されている。

## IE11 での使い方

- `element.runtimeStyle.xxx = value` で書き込むと、インライン/スタイルシートよりも強い優先度で即時反映
- プロパティ名はキャメルケース (`backgroundColor` など)
- `runtimeStyle.xxx = ''` を代入すると解除され、元の値に戻る
- 読むと「`runtimeStyle` に設定された値」だけが返り、未設定プロパティは空文字
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var box = document.getElementById('box')
box.runtimeStyle.backgroundColor = '#f66'
// 元に戻す
box.runtimeStyle.backgroundColor = ''
```

## 廃止の理由

- 標準仕様には存在しない IE 独自拡張で、優先度モデル (`!important` / インライン / カスケード) と別軸の「第 4 の優先度」を持ち込むため相互運用性が悪かった
- W3C CSSOM の `element.style` で十分代替でき、必要なら `!important` や CSS カスタムプロパティで優先度を制御できる
- Chromium ベースの新 Edge では `runtimeStyle` は実装されていない

## 現行標準での置き換え

- 一時的なスタイル上書きは `element.style.xxx = value` で行う
- `element.style` はインライン `style` 属性として書き込まれるため、カスケードの通常のインライン優先度で反映される
- 元の値を壊したくない場合は、書き込み前に `style.xxx` を変数に退避し、解除時に戻す
- さらに強い優先度が必要な場合のみ `style.setProperty('background-color', '#f66', 'important')` を使う
- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
const box = document.getElementById('box')
const prev = box.style.backgroundColor
box.style.backgroundColor = '#f66'
// 元に戻す
box.style.backgroundColor = prev
```

## 移行ノート

- `runtimeStyle` はインラインより強い優先度を持っていたため、スタイルシートで `!important` 付きのルールがあると `style.*` では上書きできないケースがある。その場合は `style.setProperty('prop', value, 'important')` を使う
- `runtimeStyle` に設定した値を「読み戻す」コードは、標準では `getComputedStyle(el)` (算出値) か `el.style` (インライン書き込み値) に分けて考える必要がある
- 解除時は `runtimeStyle.xxx = ''` が「元の値に戻る」挙動だったが、`style.xxx = ''` は「インライン解除 = 元の CSS カスケード値に戻る」なので概ね同等。ただし事前にインラインスタイルが設定されていた場合は、自分で退避/復元が必要
- 大量のスタイルを切り替えたい場合は、クラスの付け外し (`classList.add/remove`) の方が保守しやすい

## 参考

- MDN: [`HTMLElement.style`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style)
- MDN: [`CSSStyleDeclaration.setProperty()`](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration/setProperty)
- Microsoft Learn (previous-versions): [`runtimeStyle` property](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703996(v=vs.85))
