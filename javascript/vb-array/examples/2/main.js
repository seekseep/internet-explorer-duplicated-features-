// examples/1 と同じ「キー/値コレクションを列挙する」用途。
// ActiveX / VBArray は Edge Chromium に存在しないため、
// サーバから JSON で同じ形のデータを受け取る想定に置き換える。

const log = document.getElementById('log')

const hasActiveX = typeof ActiveXObject !== 'undefined'
const hasVBArray = typeof VBArray !== 'undefined'

if (!hasActiveX || !hasVBArray) {
  // 本来ここで fetch('/api/dictionary') 等を呼ぶ。
  // このサンプルではインラインのダミーデータで代替する。
  const data = { apple: 1, banana: 2, cherry: 3 }
  const lines = Object.entries(data).map(([key, value]) => `${key} = ${value}`)
  log.textContent =
    'ActiveXObject / VBArray is not available in this browser.\n' +
    'Falling back to a server-provided JSON payload:\n\n' +
    lines.join('\n')
} else {
  // IE 相当の環境 (ここには Edge Chromium では来ない)。
  log.textContent = 'Legacy ActiveX path'
}
