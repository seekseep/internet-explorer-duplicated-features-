// examples/1 と同じユースケースを Async Clipboard API で実装した例。
// secure context (https または http://localhost) かつユーザジェスチャ内から呼ぶ必要がある。

const src = document.getElementById('src')
const dst = document.getElementById('dst')
const log = document.getElementById('log')
const copyBtn = document.getElementById('copy')
const pasteBtn = document.getElementById('paste')

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(src.value)
    log.textContent = `copied: ${src.value}`
  } catch (err) {
    // NotAllowedError 等。secure context 外やジェスチャ外で起きやすい。
    log.textContent = `copy failed: ${err.message}`
  }
})

pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText()
    dst.textContent = text
    log.textContent = `pasted: ${text}`
  } catch (err) {
    log.textContent = `paste failed: ${err.message}`
  }
})
