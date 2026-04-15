# addBehavior / removeBehavior (DHTML Behaviors / HTC)

> CSS の `behavior` プロパティや `element.addBehavior()` で HTC (HTML Component) や `#default#userData` / `#default#VML` などの DHTML ビヘイビアを要素に貼り付ける IE 独自の拡張機構。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (IE10 で非推奨、IE11 は互換用途のみ) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | ビヘイビア全般は標準代替なし / `#default#userData` は `localStorage` または `IndexedDB` / `#default#VML` は SVG |

## 概要

DHTML Behaviors は IE4〜IE5 世代で導入された仕組みで、`.htc` ファイル (HTML Component) に JavaScript と公開 API を記述し、CSS の `behavior: url(foo.htc)` か `element.addBehavior('foo.htc')` で要素にアタッチすることで、カスタムタグや再利用可能な拡張ロジックを表現していた。Microsoft が提供する `#default#userData` (クライアント側ストレージ) や `#default#VML` (ベクタ描画) といった組み込みビヘイビアも同じ仕組みに載っていた。IE10 で非推奨となり、Chromium 版 Edge では `.htc`・`addBehavior`・`#default#*` のいずれも動作しない。

## IE11 での使い方

- `element.addBehavior(url)` でビヘイビアを動的にアタッチし、戻り値の ID を `element.removeBehavior(id)` に渡して解除
- 静的には CSS で `behavior: url(#default#userData)` のように指定
- `#default#userData` は `setAttribute` / `getAttribute` / `save(storeName)` / `load(storeName)` で永続化
- `#default#VML` は `<v:*>` 等のカスタム要素を描画可能にする (`xmlns:v="urn:schemas-microsoft-com:vml"` 宣言が必要)
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var store = document.getElementById('store')
store.setAttribute('note', textarea.value)
store.save('noteStore')
```

## 廃止の理由

- HTC / DHTML Behaviors は W3C 標準に取り込まれず、IE 固有仕様のまま残った
- コンポーネント化の用途は Custom Elements / Shadow DOM で標準化された
- `#default#userData` はクォータ / 永続性 / 非同期性の点で現代ストレージ API (Web Storage・IndexedDB) に劣る
- `#default#VML` は SVG が HTML5 で標準化された時点で役目を終えた
- Chromium ベースの Edge は `behavior` プロパティ・`addBehavior` を実装しておらず、`.htc` 参照は単に無視される

## 現行標準での置き換え

- **HTC 全般**: 直接の代替はなし。カスタム要素として再設計する場合は `customElements.define` + Shadow DOM を検討
- **`#default#userData`**: 同一オリジン内のキー/値ストアなら `localStorage`、構造化データや大量データなら `IndexedDB`
- **`#default#VML`**: `<svg>` を直接 DOM に書く。座標系 / 塗り / ストロークは SVG 属性で表現
- コード例: [`examples/2/`](examples/2/) (`#default#userData` と同じ「メモを保存して再読込時に復元」を `localStorage` で実装)

```js
// 抜粋 (フルコードは examples/2/main.js)
localStorage.setItem('note', textarea.value)
const saved = localStorage.getItem('note')
```

## 移行ノート

- `behavior:` を含む CSS はそのまま残していても現行 Edge では無視されるため、削除して構わない
- `userData` からの移行では、`save(storeName)` に相当する単位 (ドメイン + ストア名) を `localStorage` のキー prefix で表現するとマッピングしやすい
- `userData` は同期 API、`IndexedDB` は非同期 (イベント/Promise) なので、書き込み完了に依存する処理は `async/await` か `transaction.oncomplete` を挟む
- `#default#VML` → SVG 移行では座標属性名 (`fillcolor` → `fill`、`strokecolor` → `stroke` など) と要素名 (`v:rect` → `rect`、`v:oval` → `ellipse`) の対応表が必要
- HTC で実装していたカスタムタグは、Custom Elements (`class extends HTMLElement`) で書き直すのが現代的

## 参考

- MDN: [`Window.localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- MDN: [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- MDN: [SVG: Scalable Vector Graphics](https://developer.mozilla.org/en-US/docs/Web/SVG)
- Microsoft Learn (previous-versions): [`addBehavior` method (Windows)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa703971(v=vs.85))
- Microsoft Learn (previous-versions): [`addBehavior` method (Internet Explorer)](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/ms535922(v=vs.85))
- Microsoft Learn (previous-versions): [userData Behavior](https://learn.microsoft.com/en-us/previous-versions/ms531424(v=vs.85))
- Microsoft Learn (previous-versions): [Introduction to Persistence](https://learn.microsoft.com/en-us/previous-versions/ms531066(v=vs.85))
- Microsoft Learn: [Vector Markup Language (VML)](https://learn.microsoft.com/en-us/windows/win32/vml/web-workshop---specs---standards----introduction-to-vector-markup-language--vml-)
