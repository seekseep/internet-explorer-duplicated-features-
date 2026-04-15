// examples/1 と同じ「幅 = body の半分」を、
// CSS カスタムプロパティ + resize イベントで実装した例。
// もし JS が不要なら CSS の width: calc(50%) だけで済むが、
// ここでは setExpression 相当のユースケースを示すため JS で値を供給する。

const box = document.getElementById('box')
const detach = document.getElementById('detach')

function update() {
  // CSS の --w を JS から更新。CSS 側では width: var(--w) で消費する。
  const w = document.body.clientWidth / 2 + 'px'
  box.style.setProperty('--w', w)
  box.textContent = `--w = ${w}`
}

// 再評価のタイミングは明示的に選ぶ。
window.addEventListener('resize', update)
update()

detach.addEventListener('click', () => {
  window.removeEventListener('resize', update)
  box.textContent += ' (updates stopped)'
})
