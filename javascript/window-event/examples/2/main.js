// examples/1 と同じフォーム送信抑止を、標準 addEventListener + 第一引数の Event で実装した例。

const form = document.getElementById('form')
const nameInput = document.getElementById('name')
const log = document.getElementById('log')

form.addEventListener('submit', (ev) => {
  // Event はハンドラの第一引数で渡される。window.event には依存しない。
  log.textContent = `submit fired from: ${ev.target.id}`

  if (!nameInput.value) {
    log.textContent = 'name is required'
    // returnValue = false ではなく preventDefault。
    ev.preventDefault()
    // cancelBubble = true ではなく stopPropagation。
    ev.stopPropagation()
  }
})
