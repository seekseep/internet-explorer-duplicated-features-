// examples/1 と同じ「動作中のエンジンを表示する」ユースケース。
// 現行 JavaScript にはエンジン内省 API がないため、欠如を検出して縮退表示する。

const log = document.getElementById('log')

function safeCall(fnName) {
  // ReferenceError 回避のためグローバルオブジェクト経由で参照する。
  const fn = /** @type {unknown} */ (globalThis[fnName])
  return typeof fn === 'function' ? fn() : null
}

const name = safeCall('ScriptEngine')
const major = safeCall('ScriptEngineMajorVersion')
const minor = safeCall('ScriptEngineMinorVersion')
const build = safeCall('ScriptEngineBuildVersion')

if (name === null) {
  // Chromium Edge では常にこちら。参考情報として UA を出す。
  log.textContent =
    'ScriptEngine() is not available in this browser.\n' +
    `userAgent: ${navigator.userAgent}`
} else {
  log.textContent = `engine : ${name}\nversion: ${major}.${minor}.${build}\n`
}
