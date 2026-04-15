// examples/1 と同じユースケースを fetch() + CORS で実装した例。
// 既定で mode: 'cors' 相当だが、明示しておくと意図が伝わりやすい。
// タイムアウトは AbortSignal.timeout(ms) で表現する。

const btn = document.getElementById('btn')
const log = document.getElementById('log')
const ENDPOINT = 'https://example.com/cors/data.json'

btn.addEventListener('click', async () => {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'GET',
      mode: 'cors',
      // Cookie / 認証情報を送る場合は credentials: 'include' を追加 (サーバ側も Allow-Credentials 必須)。
      credentials: 'omit',
      signal: AbortSignal.timeout(10000),
    })

    if (!res.ok) {
      log.textContent = `error: status=${res.status}`
      return
    }

    const text = await res.text()
    log.textContent = `loaded:\n${text}`
  } catch (err) {
    if (err.name === 'TimeoutError') {
      log.textContent = 'fetch timeout'
    } else {
      log.textContent = `fetch error: ${err.message}`
    }
  }
})
