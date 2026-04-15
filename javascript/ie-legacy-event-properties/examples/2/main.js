// examples/1 と同じユースケースを標準 API (target / preventDefault / stopPropagation) で実装。

const link = document.getElementById('link')
const outer = document.getElementById('outer')
const log = document.getElementById('log')
const outerLog = document.getElementById('outer-log')

// 親要素のハンドラ。バブリングが止められていればここには来ない。
outer.addEventListener('click', () => {
  outerLog.textContent = 'outer received click (bubbled up)'
})

// リンクのハンドラ。Event オブジェクトは第一引数で受け取る。
link.addEventListener('click', (ev) => {
  // event.target: 発火元要素 (= link 自身)
  log.textContent = `clicked target=${ev.target.id}`

  // event.preventDefault(): 既定動作 (リンク遷移) をキャンセル
  ev.preventDefault()

  // event.stopPropagation(): 親要素へのバブリングを停止
  ev.stopPropagation()
})
