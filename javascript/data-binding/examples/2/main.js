// examples/1 と同じ書籍一覧を、標準 API (配列 + <template>) で描画する現行版。
// 実運用ではここを fetch('/books.json').then(r => r.json()) に置き換える。

const books = [
  { title: 'IE の本', author: '山田' },
  { title: 'Edge の本', author: '佐藤' },
  { title: 'DOM 標準の本', author: '鈴木' },
]

const tbody = document.getElementById('tbody')
const template = document.getElementById('row')
const log = document.getElementById('log')

function render(records) {
  tbody.replaceChildren()
  for (const book of records) {
    const row = template.content.cloneNode(true)
    // textContent を使って XSS を回避 (IE の dataformatas="html" 相当が必要な場合だけ innerHTML)。
    row.querySelector('.title').textContent = book.title
    row.querySelector('.author').textContent = book.author
    tbody.appendChild(row)
  }
  log.textContent = `rendered ${records.length} records`
}

render(books)
