// examples/1 と同じ挙動を標準 DOM API で実装した例。

// applyElement(wrapper, 'outside') 相当: target の位置に wrapper を差し込み、target をその子に移す。
function wrapOutside(target, wrapper) {
  target.insertAdjacentElement('beforebegin', wrapper)
  wrapper.appendChild(target)
  return wrapper
}

// applyElement(inner, 'inside') 相当: target の子ノードを全部 inner に移し、inner を target の唯一の子にする。
function wrapInside(target, inner) {
  // childNodes はライブなので静的化してからループする。
  const children = Array.from(target.childNodes)
  for (const child of children) {
    inner.appendChild(child)
  }
  target.appendChild(inner)
  return inner
}

const wrapBtn = document.getElementById('wrap')
const innerBtn = document.getElementById('inner')

wrapBtn.addEventListener('click', () => {
  const target = document.getElementById('target')
  wrapOutside(target, document.createElement('mark'))
})

innerBtn.addEventListener('click', () => {
  const target = document.getElementById('target')
  const inner = document.createElement('span')
  inner.className = 'box'
  wrapInside(target, inner)
})
