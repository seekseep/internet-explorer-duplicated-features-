// examples/1 と同じ挙動を標準 API で実装した例。

const shallowBtn = document.getElementById('remove-shallow')
const deepBtn = document.getElementById('remove-deep')

shallowBtn.addEventListener('click', () => {
  const target = document.getElementById('target')
  if (!target) return
  // removeNode(false) 相当: 自分自身だけ抜いて、子要素は親に残す。
  // childNodes はライブなのでスプレッドで配列化してから渡す。
  target.replaceWith(...target.childNodes)
})

deepBtn.addEventListener('click', (ev) => {
  const target = document.getElementById('target')
  if (!target) return
  // removeNode(true) 相当: サブツリーごと取り外す。
  // 取り外したノードを後で再利用したい場合は remove() 前に参照を保持しておく。
  const removed = target
  target.remove()
  ev.preventDefault()
  return removed
})
