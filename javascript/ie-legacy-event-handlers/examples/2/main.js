// examples/1 と同じユースケースを標準 API (MutationObserver / ResizeObserver) で実装した例。

const input = document.getElementById('input')
const setBtn = document.getElementById('set')
const log = document.getElementById('log')
const box = document.getElementById('box')
const sizeLog = document.getElementById('size-log')

// MutationObserver: 要素の属性変化を監視する (onpropertychange の代替)。
// 注: JS プロパティ (input.value) への代入は属性を書き換えないため、
// ここでは setAttribute で value 属性を書き換えるケースを対象にする。
const mo = new MutationObserver((records) => {
  for (const r of records) {
    if (r.type === 'attributes') {
      log.textContent = `attribute "${r.attributeName}" changed to "${input.getAttribute(r.attributeName)}"`
    }
  }
})
mo.observe(input, { attributes: true })

setBtn.addEventListener('click', () => {
  input.setAttribute('value', 'updated')
})

// ResizeObserver: 寸法の変化を通知する (onresizestart / onresizeend の代替)。
// 開始/終了の境界は持たないため、必要ならデバウンス等で疑似的に区別する。
const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const { width, height } = entry.contentRect
    sizeLog.textContent = `size: ${Math.round(width)}x${Math.round(height)}`
  }
})
ro.observe(box)
