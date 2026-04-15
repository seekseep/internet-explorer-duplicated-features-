// examples/1 と同じユースケースを標準の fetch() で実装した例。
// Promise / async-await ベースで書け、ActiveXObject のような COM 生成は不要。

const btn = document.getElementById('btn')
const log = document.getElementById('log')

btn.addEventListener('click', async () => {
  try {
    const res = await fetch('data.json')
    if (!res.ok) {
      log.textContent = `error: status=${res.status}`
      return
    }
    const text = await res.text()
    log.textContent = `status=${res.status}\n${text}`
  } catch (err) {
    log.textContent = `error: ${err.message}`
  }
})
