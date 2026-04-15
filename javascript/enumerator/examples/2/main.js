// examples/1 と同じ「キー/値コレクションを列挙する」用途。
// ActiveX 経由の Scripting.Dictionary は使えないので、標準の Map を iterable として扱う。

const log = document.getElementById('log')

const dict = new Map([
  ['apple', 1],
  ['banana', 2],
  ['cherry', 3],
])

// for...of は iterable ならそのまま走査できる。Enumerator のラップは不要。
const lines = []
for (const [key, value] of dict) {
  lines.push(`${key} = ${value}`)
}

log.textContent = lines.join('\n')

// 配列に落としたい場合は Array.from を使う:
// const entries = Array.from(dict)
