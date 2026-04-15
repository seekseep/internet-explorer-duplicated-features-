// IE11 の window.showModelessDialog によるモードレスダイアログ呼び出し例。
// palette.html をモードレスウィンドウとして開き、ユーザーが色を選ぶたびに
// 渡したコールバック (onPick) が呼ばれて本体ページの背景色が変わる。
// Chromium ベースの Edge では showModelessDialog が存在しないため動作しない。

var openBtn = document.getElementById('open')
var log = document.getElementById('log')

openBtn.onclick = function () {
  // showModelessDialog は呼び出し元をブロックしない。
  // varArgIn にコールバックを渡すと、子側は window.dialogArguments から参照できる。
  window.showModelessDialog(
    'palette.html',
    {
      onPick: function (color) {
        document.body.style.backgroundColor = color
        log.innerText = '選択色: ' + color
      },
    },
    'dialogWidth:240px;dialogHeight:180px;center:yes;resizable:no;status:no',
  )
}
