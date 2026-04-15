// examples/1 と同じ挙動を標準 API の replaceChild / insertBefore で実装した例。

// 2 つのノードの位置を交換するヘルパ。
// a が b の直前にいるケースでも正しく動くよう、nextSibling を先に退避してから動かす。
function swapNodes(a, b) {
  if (a === b || !a.parentNode || !b.parentNode) return
  const aParent = a.parentNode
  // a の次のきょうだいが b のときは、a を動かした瞬間に位置がずれるため基準点を a 自身にする。
  const aNext = a.nextSibling === b ? a : a.nextSibling
  b.parentNode.insertBefore(a, b)
  aParent.insertBefore(b, aNext)
}

const swapAbBtn = document.getElementById('swap-ab')
const swapAcBtn = document.getElementById('swap-ac')

swapAbBtn.addEventListener('click', () => {
  const a = document.getElementById('a')
  const b = document.getElementById('b')
  swapNodes(a, b)
})

swapAcBtn.addEventListener('click', () => {
  const a = document.getElementById('a')
  const c = document.getElementById('c')
  swapNodes(a, c)
})
