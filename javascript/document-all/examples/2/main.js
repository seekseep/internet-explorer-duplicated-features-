// examples/1 と同じユースケースを標準 DOM API で実装した例。
// getElementById / querySelectorAll / getElementsByTagName で置き換える。

const btn = document.getElementById('btn')
const log = document.getElementById('log')

btn.addEventListener('click', () => {
  const lines = []

  // ID での取得: document.all[id] → document.getElementById(id)
  const title = document.getElementById('title')
  lines.push(`title.id=${title.id} text=${title.textContent}`)

  // タグ名での取得: document.all.tags('p') → document.querySelectorAll('p') / getElementsByTagName('p')
  const paragraphs = document.querySelectorAll('p')
  lines.push(`p.length=${paragraphs.length}`)
  paragraphs.forEach((p, i) => {
    lines.push(`  [${i}] ${p.textContent}`)
  })

  // 数値インデックスでの先頭要素 (document.all.item(0) 相当)。
  // 厳密に等価な単一 API はないため、用途に応じて書き換える。
  const first = document.body.children[0]
  lines.push(`first body child tag=${first.tagName}`)

  log.textContent = lines.join('\n')
})
