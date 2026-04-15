// examples/1 と同じユースケース (名前入力モーダル) を標準 API の
// <dialog> 要素と HTMLDialogElement.showModal() で実装した例。

const openBtn = document.getElementById('open')
const log = document.getElementById('log')
const dialog = document.getElementById('dialog')
const nameInput = document.getElementById('name')

// showModalDialog と違い、showModal() は呼び出し元をブロックしない。
// ダイアログが閉じたことは close イベントで検知し、戻り値は dialog.returnValue で受け取る。
function openNameDialog(message) {
  nameInput.value = ''
  // 旧 showModalDialog の dialogArguments 相当: 同一ドキュメントなので通常の DOM 操作で渡せる。
  dialog.querySelector('label').firstChild.textContent = message

  return new Promise((resolve) => {
    dialog.addEventListener(
      'close',
      () => {
        // <form method="dialog"> の submit ボタンの value が returnValue に入る。
        // OK の場合は入力値を、キャンセルの場合は空文字を返す。
        resolve(dialog.returnValue === 'ok' ? nameInput.value : '')
      },
      { once: true },
    )
    dialog.showModal()
  })
}

openBtn.addEventListener('click', async () => {
  const result = await openNameDialog('名前を入力してください')
  if (result) {
    log.textContent = `こんにちは, ${result} さん`
  } else {
    log.textContent = 'キャンセルされました'
  }
})
