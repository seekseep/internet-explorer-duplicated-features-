// examples/1 と同じ「ユーザの好みの言語を取得する」用途を、
// 標準の navigator.language / navigator.languages で実装した例。
// cpuClass / userProfile / appMinorVersion に対応する標準 API は存在しない。

const log = document.getElementById('log')

const primary = navigator.language // 例: "ja-JP"
const preferred = navigator.languages // 例: ["ja-JP", "ja", "en-US", "en"]

const lines = [
  `navigator.language       : ${primary}`,
  `navigator.languages      : ${JSON.stringify(preferred)}`,
  '',
  '-- unavailable in modern browsers --',
  `navigator.cpuClass       : ${navigator.cpuClass ?? '(undefined)'}`,
  `navigator.userProfile    : ${navigator.userProfile ?? '(undefined)'}`,
  `navigator.appMinorVersion: ${navigator.appMinorVersion ?? '(undefined)'}`,
]
log.textContent = lines.join('\n')

// 言語設定が変わったら再反映したい場合は languagechange イベントを使う:
// window.addEventListener('languagechange', () => { ... })
