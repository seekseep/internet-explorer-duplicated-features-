// ms* プレフィックス付き API 群で「遅延コールバックと計測」を行う例。
// Chromium ベースの Edge では msSetImmediate / msPerformance / msWriteProfilerMark は未定義。

var log = document.getElementById('log')
var runBtn = document.getElementById('run')

runBtn.attachEvent('onclick', function () {
  var lines = []

  // msPerformance.mark は IE9+ の計測マーク。標準 performance.mark に相当。
  msPerformance.mark('start')

  // msWriteProfilerMark は ETW に外部トレースを残す。OS 側の WPA 等で解析。
  msWriteProfilerMark('before-immediate')

  // msSetImmediate は setImmediate のベンダー先行実装。
  var id = msSetImmediate(function () {
    msWriteProfilerMark('after-immediate')
    msPerformance.mark('end')
    msPerformance.measure('work', 'start', 'end')

    lines.push('msPerformance entries:')
    var measures = msPerformance.getMeasures('work')
    for (var i = 0; i < measures.length; i++) {
      lines.push(' - ' + measures[i].name + ': ' + measures[i].duration + 'ms')
    }
    log.innerText = lines.join('\n')
  })

  // 取り消したいときは msClearImmediate。
  void id
})
