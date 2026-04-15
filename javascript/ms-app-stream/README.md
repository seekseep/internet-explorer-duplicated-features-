# `MSApp` / `MSStream` / `ms*` プレフィックス API 群

> `MSApp` / `MSStream` / `msSetImmediate` / `msClearImmediate` / `msIndexedDB` / `msWriteProfilerMark` / `msPerformance` / `MSPerformanceTiming` / `MSPerformanceNavigation` — IE / Windows ストアアプリ向けの `ms` プレフィックス API 群。

## ステータス

| 項目 | 値 |
| --- | --- |
| IE11 | 利用可 (一部は Windows ストアアプリ (WWA) / ME10+ 固有) |
| Edge (Chromium) | 廃止 / 削除 |
| 置き換え | `setTimeout(fn, 0)` / `queueMicrotask()` / `indexedDB` / `performance.*` / `PerformanceObserver` |

## 概要

IE10 で W3C ドラフト段階の API を先行実装する際、Microsoft は `ms` プレフィックスを付けて出荷する慣例をとった。このディレクトリではそれら `ms*` ファミリをまとめて扱う。

| API | 役割 | 現行相当 |
| --- | --- | --- |
| `MSApp` | Windows ストアアプリ (WWA) 専用ヘルパ (Blob / Stream 作成、優先度付き実行) | Blob / Streams 標準、`queueMicrotask` |
| `MSStream` | `IInputStream` と相互運用するための Stream 型 | `ReadableStream` |
| `msSetImmediate` / `msClearImmediate` | マイクロタスク的な即時コールバック | `setTimeout(fn, 0)` / `queueMicrotask()` |
| `msIndexedDB` | `indexedDB` のベンダー先行実装 | `indexedDB` |
| `msWriteProfilerMark` | ETW (Event Tracing for Windows) にマークを書き込む | `performance.mark()` |
| `msPerformance` | IE9 ドラフト版の Performance API | `performance` (`User Timing L2`) |
| `MSPerformanceTiming` / `MSPerformanceNavigation` | 上記の timing / navigation 型 | `PerformanceNavigationTiming` / `PerformanceObserver` |

## IE11 での使い方

- `msSetImmediate(cb)` → すぐに呼ばれるコールバック。`msClearImmediate(id)` で取り消し
- `msPerformance.mark("x")` / `msPerformance.measure("m", "a", "b")` で計測
- `msWriteProfilerMark("start")` で ETW に外部トレースを残し、WPA 等で解析
- `MSApp.*` は Windows ストアアプリ (`ms-appx:` ローカルコンテキスト) でのみ存在
- コード例: [`examples/1/`](examples/1/)

```js
// 抜粋 (フルコードは examples/1/main.js)
var id = msSetImmediate(function () {
  msWriteProfilerMark('after-immediate')
  msPerformance.mark('done')
})
```

## 廃止の理由

- W3C / WHATWG で標準化が完了した結果、プレフィックスなし版 (`indexedDB`, `performance`, `setImmediate` は標準化されず) に集約された
- `setImmediate` は標準化に失敗し、MDN でも非推奨・非標準として扱われている
- `MSApp` は Windows ストアアプリ (JavaScript) のランタイム固有で、Edge Chromium の PWA / WebView2 では不要
- `msWriteProfilerMark` の ETW 書き込みは OS 依存であり、標準 Performance API で代替できる
- Chromium Edge は V8 + Chromium ランタイムを使うため、Trident / Chakra 時代のベンダー API を維持する理由がない

## 現行標準での置き換え

| 旧 | 新 |
| --- | --- |
| `msSetImmediate(fn)` | `setTimeout(fn, 0)` / `queueMicrotask(fn)` |
| `msClearImmediate(id)` | `clearTimeout(id)` |
| `msIndexedDB` | `indexedDB` |
| `msWriteProfilerMark(name)` | `performance.mark(name)` |
| `msPerformance.mark/measure` | `performance.mark` / `performance.measure` |
| `MSPerformanceTiming` | `PerformanceNavigationTiming` (`performance.getEntriesByType('navigation')[0]`) |
| `MSPerformanceNavigation` | 同上 |
| `MSStream` | `ReadableStream` / `Response.body` |
| `MSApp.*` | 基本的に不要。必要なら `Blob` / `URL.createObjectURL` / `structuredClone` |

- コード例: [`examples/2/`](examples/2/)

```js
// 抜粋 (フルコードは examples/2/main.js)
performance.mark('start')
queueMicrotask(() => {
  performance.mark('end')
  performance.measure('work', 'start', 'end')
})
```

## 移行ノート

- `ms` プレフィックス付き名称は grep で一括検出できる (`/\bms[A-Z]/` や `\bMSApp\b` / `\bMSStream\b` / `\bMSPerformance`)
- `msSetImmediate` は **標準の `setImmediate` も Web では非標準** な点に注意。`setTimeout(fn, 0)` か `queueMicrotask(fn)` を用途で使い分ける (マイクロタスクにしたいなら後者、マクロタスクで良ければ前者)
- `performance.timing` (旧式) は非推奨。`performance.getEntriesByType('navigation')[0]` や `PerformanceObserver` で読むのが現行
- `msWriteProfilerMark` による ETW 連携は標準では再現できない。ブラウザ内の計測で足りるなら `performance.mark` で代替。OS レベル計測が必須なら DevTools の Performance パネルか外部プロファイラに切り替える
- `MSStream` を `XMLHttpRequest.responseType = "ms-stream"` と一緒に使っていたコードは、`fetch()` + `response.body` (`ReadableStream`) に書き直す
- `MSApp.execAtPriority` など優先度付き実行は標準化されていない (`Scheduler.postTask` が策定中)。当面は素の `queueMicrotask` / `setTimeout` で妥協する

## 参考

- Microsoft Learn (previous-versions): [`MSApp` object](https://learn.microsoft.com/en-us/previous-versions/hh772326(v=vs.85))
- Microsoft Learn (previous-versions): [`MSStream` object](https://learn.microsoft.com/en-us/previous-versions/hh772328(v=vs.85))
- Microsoft Learn (previous-versions): [`msWriteProfilerMark` method](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/dd433053(v=vs.85))
- Microsoft Learn (previous-versions): [`measure` Method (`MSPerformance`)](https://learn.microsoft.com/en-us/previous-versions/ff975190(v=vs.85))
- MDN: [`Performance`](https://developer.mozilla.org/en-US/docs/Web/API/Performance)
- MDN: [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- MDN: [`Window.setImmediate()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/setImmediate) (非標準)
- MDN: [`queueMicrotask()`](https://developer.mozilla.org/en-US/docs/Web/API/queueMicrotask)
