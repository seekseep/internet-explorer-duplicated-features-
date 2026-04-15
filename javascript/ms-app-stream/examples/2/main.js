// examples/1 と同じ「遅延コールバックと計測」ユースケースを、
// 標準の performance.* と queueMicrotask で書き直した例。

const log = document.getElementById('log')
const runBtn = document.getElementById('run')

runBtn.addEventListener('click', () => {
  const lines = []

  performance.mark('start')

  // msSetImmediate 相当: マイクロタスクなら queueMicrotask、
  // マクロタスクで良ければ setTimeout(fn, 0)。
  queueMicrotask(() => {
    performance.mark('end')
    performance.measure('work', 'start', 'end')

    lines.push('performance entries:')
    for (const entry of performance.getEntriesByName('work', 'measure')) {
      lines.push(` - ${entry.name}: ${entry.duration.toFixed(3)}ms`)
    }
    log.textContent = lines.join('\n')

    // 後片付け: Performance バッファを汚さないようマーク/メジャーを消す。
    performance.clearMarks('start')
    performance.clearMarks('end')
    performance.clearMeasures('work')
  })
})
