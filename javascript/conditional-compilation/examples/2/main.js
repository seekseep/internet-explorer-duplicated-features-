// examples/1 と同じ「環境差を検出して分岐する」用途を、プリプロセッサではなく
// 実行時の機能検出で実装する例。現行 JavaScript にはプリプロセッサが存在しない。

const log = document.getElementById('log')

// ブラウザ名ではなく「必要な API が存在するか」で分岐するのが定石。
const features = {
  fetch: 'fetch' in window,
  intersectionObserver: 'IntersectionObserver' in window,
  structuredClone: typeof structuredClone === 'function',
}

const missing = Object.keys(features).filter((key) => !features[key])

if (missing.length === 0) {
  log.textContent = 'All required features are available'
} else {
  // 足りない API があれば、polyfill の読み込みや機能劣化で対応する。
  log.textContent = `Missing features: ${missing.join(', ')} — degrade gracefully`
}
