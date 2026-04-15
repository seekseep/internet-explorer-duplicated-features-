// IE11 の window.showModalDialog によるモーダルダイアログ呼び出し例。
// dialog.html を別ウィンドウでモーダル表示し、子側が window.returnValue に
// 代入した値を呼び出し元が同期的に受け取る。
// Chromium ベースの Edge では showModalDialog が存在しないため動作しない。

var openBtn = document.getElementById('open')
var log = document.getElementById('log')

openBtn.onclick = function () {
  // 第 2 引数は子ダイアログの window.dialogArguments として渡される。
  // 第 3 引数はセミコロン区切りのウィンドウ装飾指定。
  var result = window.showModalDialog(
    'dialog.html',
    { message: '名前を入力してください' },
    'dialogWidth:320px;dialogHeight:200px;center:yes;resizable:no',
  )

  // showModalDialog はダイアログが閉じるまでスクリプトの実行をブロックし、
  // 子ウィンドウが window.returnValue に代入した値を戻り値として返す。
  if (result) {
    log.innerText = 'こんにちは, ' + result + ' さん'
  } else {
    log.innerText = 'キャンセルされました'
  }
}
