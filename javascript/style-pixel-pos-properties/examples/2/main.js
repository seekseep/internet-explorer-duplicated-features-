// examples/1 と同じ操作を、標準 API だけで実装した例。
// - インラインで指定した値の数値化: parseFloat(style.xxx)
// - 描画上の実寸: element.getBoundingClientRect()

const box = document.getElementById('box')
const log = document.getElementById('log')

function readInlinePx(prop) {
  // style.left などは "10px" 形式の文字列。未指定なら空文字。
  return parseFloat(box.style[prop]) || 0
}

function dump() {
  const rect = box.getBoundingClientRect()
  const lines = [
    `style.left          = ${box.style.left}`,
    `parseFloat(left)    = ${readInlinePx('left')}`,
    `style.width         = ${box.style.width}`,
    `parseFloat(width)   = ${readInlinePx('width')}`,
    `getBoundingClientRect().left  = ${rect.left}`,
    `getBoundingClientRect().width = ${rect.width}`,
    `offsetWidth                   = ${box.offsetWidth}`,
  ]
  log.textContent = lines.join('\n')
}

document.getElementById('right').addEventListener('click', () => {
  // 書き込みは必ず単位付き文字列で。
  box.style.left = readInlinePx('left') + 10 + 'px'
  dump()
})

document.getElementById('grow').addEventListener('click', () => {
  box.style.width = readInlinePx('width') + 10 + 'px'
  dump()
})

dump()
