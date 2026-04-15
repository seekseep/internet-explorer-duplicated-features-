// window.execScript で文字列を JScript として実行する例。
// Chromium ベースの Edge では execScript が存在しないため TypeError になる。

// 文字列として組み立てた式を、IE の JScript エンジンでそのまま実行する。
var code =
  'var result = 1 + 2; ' +
  'document.getElementById("log").innerText = "1 + 2 = " + result;'

// 第 2 引数は既定で "JScript"。"VBScript" にすれば VBScript として実行される。
window.execScript(code, 'JScript')
