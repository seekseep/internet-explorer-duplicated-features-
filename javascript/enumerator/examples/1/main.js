// Enumerator で ActiveX コレクション (Scripting.Dictionary のキー) を列挙する例。
// Chromium ベースの Edge では Enumerator / ActiveXObject が存在しないため動作しない。

var log = document.getElementById('log')

var dict = new ActiveXObject('Scripting.Dictionary')
dict.add('apple', 1)
dict.add('banana', 2)
dict.add('cherry', 3)

var lines = []
// Keys() の戻り値はインデックスアクセスできないコレクション。
// Enumerator でラップし、atEnd / moveNext / item の 3 点セットで走査する。
var e = new Enumerator(dict.Keys())
for (; !e.atEnd(); e.moveNext()) {
  var key = e.item()
  lines.push(key + ' = ' + dict.item(key))
}

log.innerText = lines.join('\n')
