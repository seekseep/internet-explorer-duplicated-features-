# 廃止された JavaScript 機能 一覧

Internet Explorer 11 で利用できたが、Microsoft Edge (Chromium) で廃止 / 削除された JavaScript API・機能の一覧。

書き方 / テンプレートは [../AGENTS.md](../AGENTS.md) を参照。

関連する API はまとめて 1 ドキュメントにしている (例: `event.srcElement` / `returnValue` / `cancelBubble` は `ie-legacy-event-properties/` で一括)。

## ステータスの凡例

- `未調査` — まだ詳細を調査していない
- `調査中` — 廃止理由・置き換え候補を調査中
- `元実装済` — `examples/1/` (IE 実装) を作成済
- `置換済` — `examples/2/` (現行標準 API) も作成済
- `完了` — ドキュメント・コード例ともに完成

---

## DOM / BOM

| 機能 | 置き換え | ステータス | リンク |
| --- | --- | --- | --- |
| `window.showModalDialog` | `<dialog>.showModal()` | 完了 | [show-modal-dialog/](show-modal-dialog/) |
| `window.showModelessDialog` | `<dialog>.show()` / `window.open` | 完了 | [show-modeless-dialog/](show-modeless-dialog/) |
| `window.external.*` (`AddFavorite` / `AddSearchProvider`) | 代替 UX (Ctrl+D / OpenSearch) | 完了 | [window-external/](window-external/) |
| `window.event` | `Event` を引数で受ける | 完了 | [window-event/](window-event/) |
| `window.clipboardData` | `navigator.clipboard` | 完了 | [clipboard-data/](clipboard-data/) |
| `document.all` | `getElementById` / `querySelector*` | 完了 | [document-all/](document-all/) |
| `document.selection` | `window.getSelection()` + `Range` | 完了 | [document-selection/](document-selection/) |
| `document.applets` / `document.plugins` | 代替なし (プラグイン全廃止) | 完了 | [document-applets-plugins/](document-applets-plugins/) |
| `element.attachEvent` / `detachEvent` | `addEventListener` / `removeEventListener` | 完了 | [attach-event/](attach-event/) |
| `element.fireEvent` | `dispatchEvent(new Event/CustomEvent)` | 完了 | [fire-event/](fire-event/) |
| `element.setCapture` / `releaseCapture` | `setPointerCapture` / `releasePointerCapture` | 完了 | [set-capture/](set-capture/) |
| `element.createTextRange` / `TextRange` | `Range` + `Selection` | 完了 | [create-text-range/](create-text-range/) |
| `element.createControlRange` / `ControlRange` | 自前の配列管理 | 完了 | [create-control-range/](create-control-range/) |
| `element.removeNode` | `element.remove()` / `removeChild` | 完了 | [remove-node/](remove-node/) |
| `element.swapNode` | `replaceChild` / `insertBefore` | 完了 | [swap-node/](swap-node/) |
| `element.applyElement` | `insertAdjacentElement` ほか | 完了 | [apply-element/](apply-element/) |
| `element.mergeAttributes` | `attributes` 走査 + `setAttribute` | 完了 | [merge-attributes/](merge-attributes/) |
| `element.clearAttributes` | `attributes` 走査 + `removeAttribute` | 完了 | [clear-attributes/](clear-attributes/) |
| `event.srcElement` / `returnValue` / `cancelBubble` | `target` / `preventDefault` / `stopPropagation` | 完了 | [ie-legacy-event-properties/](ie-legacy-event-properties/) |
| `onpropertychange` / `onhelp` / `onlosecapture` / `onmove*` / `onresize*` | MutationObserver / ResizeObserver ほか | 完了 | [ie-legacy-event-handlers/](ie-legacy-event-handlers/) |
| `msPointer*` | 標準 Pointer Events | 完了 | [ms-pointer-events/](ms-pointer-events/) |

## 言語 / ホストオブジェクト

| 機能 | 置き換え | ステータス | リンク |
| --- | --- | --- | --- |
| `ActiveXObject` | `fetch` / `XMLHttpRequest` | 完了 | [active-x-object/](active-x-object/) |
| `XDomainRequest` | `fetch` + CORS | 完了 | [x-domain-request/](x-domain-request/) |
| `VBArray` | 代替なし (ActiveX 廃止) | 完了 | [vb-array/](vb-array/) |
| `Enumerator` | `for...of` / `Array.from` | 完了 | [enumerator/](enumerator/) |
| `execScript` | `eval` / `Function` (非推奨) | 完了 | [exec-script/](exec-script/) |
| `/*@cc_on@*/` / `@_jscript*` | 代替なし (特徴検出へ) | 完了 | [conditional-compilation/](conditional-compilation/) |
| `ScriptEngine*()` | 代替なし | 完了 | [script-engine/](script-engine/) |
| `MSApp` / `MSStream` / `msSetImmediate` / `msWriteProfilerMark` / `msIndexedDB` / `msPerformance*` | `queueMicrotask` / `indexedDB` / `performance.*` | 完了 | [ms-app-stream/](ms-app-stream/) |
| `navigator.userProfile` / `cpuClass` / `appMinorVersion` / `*Language` | `navigator.language(s)` ほか | 完了 | [navigator-legacy/](navigator-legacy/) |

## スタイル / レイアウト / レガシー

| 機能 | 置き換え | ステータス | リンク |
| --- | --- | --- | --- |
| `element.currentStyle` | `getComputedStyle` | 完了 | [current-style/](current-style/) |
| `element.runtimeStyle` | `element.style.*` 直接代入 | 完了 | [runtime-style/](runtime-style/) |
| `element.filters` / `style.filter` (DX filters) | CSS `filter` / `backdrop-filter` | 完了 | [filters/](filters/) |
| `style.setExpression` / `getExpression` / `removeExpression` | CSS `calc()` / Custom Properties | 完了 | [style-expression/](style-expression/) |
| `style.pixel*` / `pos*` | `parseFloat(style.*)` / `getBoundingClientRect` | 完了 | [style-pixel-pos-properties/](style-pixel-pos-properties/) |
| `element.addBehavior` / `removeBehavior` (HTC / userData / VML) | `localStorage` / `IndexedDB` / SVG | 完了 | [add-behavior/](add-behavior/) |
| `element.componentFromPoint` | `document.elementFromPoint` | 完了 | [component-from-point/](component-from-point/) |
| `element.canHaveHTML` / `isTextEdit` / `outerText` / `tagUrn` / `scopeName` / `uniqueID` | 特徴検出 / 独自 ID 管理 | 完了 | [ie-legacy-element-properties/](ie-legacy-element-properties/) |
| `element.dataFld` / `dataSrc` / `dataFormatAs` / `recordset` | 自前 / フレームワーク | 完了 | [data-binding/](data-binding/) |
| `document.execCommand("Print" / "SaveAs")` | `window.print()` / `<a download>` | 完了 | [exec-command-print-save/](exec-command-print-save/) |
