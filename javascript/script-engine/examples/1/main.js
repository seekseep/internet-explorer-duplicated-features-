// JScript の ScriptEngine 系関数でエンジン名とバージョンを取得する例。
// Chromium ベースの Edge ではこれらの関数は未定義のため ReferenceError になる。

var log = document.getElementById('log')

// それぞれグローバル関数として呼び出せる。JScript 固有の拡張。
var name = ScriptEngine() // "JScript"
var major = ScriptEngineMajorVersion() // 例: 11
var minor = ScriptEngineMinorVersion() // 例: 0
var build = ScriptEngineBuildVersion() // 例: 9600

log.innerText =
  'engine : ' +
  name +
  '\n' +
  'version: ' +
  major +
  '.' +
  minor +
  '.' +
  build +
  '\n'
