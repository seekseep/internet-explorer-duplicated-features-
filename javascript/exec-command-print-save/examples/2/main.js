// examples/1 と同じユースケースを標準 API で実装した例。
// 'Print' は window.print()、'SaveAs' は Blob + <a download> によるダウンロードで代替する。
// 「現在のページを丸ごと保存」とは意味合いがずれ、スクリプト側で保存内容を組み立てる点に注意。

const log = document.getElementById('log')
const printBtn = document.getElementById('print')
const saveBtn = document.getElementById('save')

printBtn.addEventListener('click', () => {
  window.print()
  log.textContent = 'print dialog requested'
})

saveBtn.addEventListener('click', () => {
  // 現在の DOM をシリアライズしてファイル化する。
  const html = '<!doctype html>\n' + document.documentElement.outerHTML
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = 'page.html'
  document.body.appendChild(a)
  a.click()
  a.remove()

  // オブジェクト URL は使い終わったら解放する。
  URL.revokeObjectURL(url)

  log.textContent = 'download triggered: page.html'
})
