// examples/1 と同じユースケース (applet / plugin の列挙) を現行 Edge で実行し、
// 旧 API が「実質的に機能しない」ことを確認する例。
// Java アプレットも NPAPI プラグインも復活させることはできないため、
// 「機能が存在しないことの検出」と「構造的な代替 (<embed> 等) の扱い」を示す。

const btn = document.getElementById('btn')
const log = document.getElementById('log')

btn.addEventListener('click', () => {
  const lines = []

  // document.applets は互換目的の空コレクション。
  // <applet> 要素があってもヒットしない。
  lines.push(`document.applets.length = ${document.applets.length}`)
  lines.push(`  (HTML Standard: applets は常に空の HTMLCollection を返す)`)

  // document.plugins は <embed> 要素のコレクションに再定義されている。
  // NPAPI プラグインの有無とは無関係。
  const plugins = document.plugins
  lines.push(`document.plugins.length = ${plugins.length}`)
  for (const embed of plugins) {
    lines.push(`  embed id=${embed.id} type=${embed.type} (プラグインは実行されない)`)
  }

  // navigator.plugins は非推奨。現行 Edge は固定のハードコード値を返す。
  // PDF 埋め込み可否は Navigator.pdfViewerEnabled を使う。
  lines.push(`navigator.plugins.length = ${navigator.plugins.length}`)
  lines.push(`navigator.pdfViewerEnabled = ${navigator.pdfViewerEnabled}`)

  log.textContent = lines.join('\n')
})
