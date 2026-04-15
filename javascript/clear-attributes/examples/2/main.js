// examples/1 と同じ挙動を標準 API で実装した例。

// IE の clearAttributes 相当。id を残して他の属性をすべて取り除く。
// 完全に全属性を外したい場合は preserve を空配列にする。
function clearAttributes(element, preserve = ['id']) {
  for (const name of element.getAttributeNames()) {
    if (preserve.includes(name)) continue
    element.removeAttribute(name)
  }
}

const clearBtn = document.getElementById('clear')
const log = document.getElementById('log')

clearBtn.addEventListener('click', () => {
  const target = document.getElementById('target')
  if (!target) return

  clearAttributes(target)

  const names = target.getAttributeNames()
  log.textContent = `remaining attributes: ${names.join(', ')}`
})
