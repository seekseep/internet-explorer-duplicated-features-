// examples/1 と同じ挙動を標準 API で実装した例。

// src の属性を dest にコピーする。mergeAttributes の素朴な代替実装。
function mergeAttributes(dest, src) {
  for (const attr of src.attributes) {
    dest.setAttribute(attr.name, attr.value)
  }
}

const convertBtn = document.getElementById('convert')
const log = document.getElementById('log')

convertBtn.addEventListener('click', () => {
  const oldEl = document.getElementById('old')
  if (!oldEl) return

  const newEl = document.createElement('button')
  // 子ノードはそのまま移す (属性コピーとは独立した操作)。
  while (oldEl.firstChild) {
    newEl.appendChild(oldEl.firstChild)
  }

  mergeAttributes(newEl, oldEl)
  oldEl.replaceWith(newEl)

  log.textContent = `id=${newEl.id} class=${newEl.className} title=${newEl.title} data-role=${newEl.getAttribute('data-role')}`
})
