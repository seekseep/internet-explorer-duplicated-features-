// IE11 の clearAttributes による属性一括削除例。
// Chromium ベースの Edge では clearAttributes が存在しないため動作しない。

var clearBtn = document.getElementById('clear')
var log = document.getElementById('log')

clearBtn.attachEvent('onclick', function () {
  var target = document.getElementById('target')
  if (!target) return

  // IE 仕様では id やインラインスタイル、スクリプト専用プロパティは残る。
  target.clearAttributes()

  // 残った属性を確認する。
  var names = []
  for (var i = 0; i < target.attributes.length; i += 1) {
    names.push(target.attributes[i].name)
  }
  log.innerText = 'remaining attributes: ' + names.join(', ')
})
