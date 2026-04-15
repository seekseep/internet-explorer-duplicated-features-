// IE 独自の navigator 拡張プロパティから「ユーザの好みの言語」と
// 端末情報を取り出す例。Chromium ベースの Edge では
// これらのプロパティはいずれも undefined を返す。

var log = document.getElementById('log')

// 言語は 3 種類のプロパティのうち最初に値があるものを採用するのが IE 定石。
var lang =
  navigator.userLanguage ||
  navigator.browserLanguage ||
  navigator.systemLanguage ||
  'unknown'

var cpu = navigator.cpuClass || 'unknown' // "x86" 等
var minor = navigator.appMinorVersion || '' // 例: "SP3"

var lines = [
  'language (userLanguage)  : ' + navigator.userLanguage,
  'language (browserLang)   : ' + navigator.browserLanguage,
  'language (systemLang)    : ' + navigator.systemLanguage,
  'picked language          : ' + lang,
  'cpuClass                 : ' + cpu,
  'appMinorVersion          : ' + minor,
]
log.innerText = lines.join('\n')
