// examples/1 と同じ「文字列コードを実行する」用途を、標準の eval で実装した例。
// 注意: eval / Function は任意コード実行であり、本番コードでは可能な限り避ける。

const code =
  'const result = 1 + 2; ' +
  'document.getElementById("log").textContent = "1 + 2 = " + result;'

// execScript はグローバルスコープで評価されていたため、
// 挙動を合わせたい場合はインダイレクト eval でグローバル評価にする。
;(0, eval)(code)

// 代替として Function コンストラクタを使うと、スコープが明示的に切れる。
// const run = new Function(code)
// run()
