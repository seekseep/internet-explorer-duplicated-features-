// IE11 の document.applets / document.plugins / navigator.plugins による列挙例。
// Chromium ベースの Edge では applet 要素も NPAPI プラグインもサポートされないため、
// 同じコードを実行しても意味のある結果は返らない。

var btn = document.getElementById('btn')
var log = document.getElementById('log')

btn.attachEvent('onclick', function () {
  var lines = []

  // <applet> 要素のコレクション。Java Plug-in が動く IE なら、
  // applets[0] を通じて Java オブジェクトの public メソッドを呼べた。
  var applets = document.applets
  lines.push('document.applets.length = ' + applets.length)
  for (var i = 0; i < applets.length; i++) {
    lines.push('  applet[' + i + '] id=' + applets[i].id + ' code=' + applets[i].code)
  }

  // IE では document.plugins は <embed> のコレクション (embeds と同一)。
  var plugins = document.plugins
  lines.push('document.plugins.length = ' + plugins.length)
  for (var j = 0; j < plugins.length; j++) {
    lines.push('  plugin[' + j + '] id=' + plugins[j].id + ' type=' + plugins[j].type)
  }

  // インストール済みプラグイン (NPAPI)。IE ではほとんど空。
  var nav = navigator.plugins
  lines.push('navigator.plugins.length = ' + nav.length)

  log.innerText = lines.join('\n')
})
