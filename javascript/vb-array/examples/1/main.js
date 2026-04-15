// ActiveX 経由で取得した Safe Array を VBArray でラップし、JScript 配列に変換する例。
// Chromium ベースの Edge では ActiveXObject / VBArray のいずれも存在しない。

var log = document.getElementById('log')

// Scripting.Dictionary は ActiveX の単純なキー/値コレクション。
// Keys() は Safe Array を返すため、そのままでは JScript から走査できない。
var dict = new ActiveXObject('Scripting.Dictionary')
dict.add('apple', 1)
dict.add('banana', 2)
dict.add('cherry', 3)

// VBArray でラップしてから toArray() で普通の配列に変換する。
var keys = new VBArray(dict.Keys()).toArray()
var values = new VBArray(dict.Items()).toArray()

var lines = []
for (var i = 0; i < keys.length; i++) {
  lines.push(keys[i] + ' = ' + values[i])
}
log.innerText = lines.join('\n')
