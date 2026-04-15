// JScript 条件付きコンパイルで IE を識別し、バージョンを表示する例。
// Chromium ベースの Edge では /*@cc_on ... @*/ は単なるコメントとして無視される。

var log = document.getElementById('log')
var isIE = false
var jscriptVersion = null

/*@cc_on
  isIE = true
  jscriptVersion = @_jscript_version
@*/

if (isIE) {
  // IE でのみ通る分岐。@_jscript_version は 5.8 など。
  log.innerText = 'IE JScript detected: version ' + jscriptVersion
} else {
  // 非 IE (そもそも Edge Chromium ではここに来る)。
  log.innerText = 'Not running on JScript'
}
