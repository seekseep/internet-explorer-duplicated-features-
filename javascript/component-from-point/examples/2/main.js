// componentFromPoint の代替。document.elementFromPoint で最前面要素を得たうえで、
// getBoundingClientRect と clientWidth/Height からスクロールバー帯に入っているかを判定する。

const box = document.getElementById('box')
const log = document.getElementById('log')

function classify(x, y) {
  const hit = document.elementFromPoint(x, y)
  if (!hit || (hit !== box && !box.contains(hit))) {
    return 'outside'
  }

  const rect = box.getBoundingClientRect()
  // clientWidth/Height はスクロールバーを含まない領域サイズ。差分がスクロールバー帯。
  const vScrollbarLeft = rect.left + box.clientLeft + box.clientWidth
  const hScrollbarTop = rect.top + box.clientTop + box.clientHeight

  const onVerticalScrollbar = x >= vScrollbarLeft && x < rect.right
  const onHorizontalScrollbar = y >= hScrollbarTop && y < rect.bottom

  if (onVerticalScrollbar && onHorizontalScrollbar) return 'scrollbarCorner'
  if (onVerticalScrollbar) return 'scrollbarV'
  if (onHorizontalScrollbar) return 'scrollbarH'
  return 'client'
}

box.addEventListener('mousemove', (ev) => {
  log.textContent = `classify = "${classify(ev.clientX, ev.clientY)}"`
})

box.addEventListener('mouseleave', () => {
  log.textContent = 'left the box'
})
