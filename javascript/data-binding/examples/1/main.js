// IE11 の Data Binding を DOM 側から観察する例。
// table 要素の recordset / dataSrc プロパティは IE 独自で、Chromium 版 Edge には存在しない。

var table = document.getElementsByTagName('table')[0]
var log = document.getElementById('log')

// DOM プロパティ経由でもバインディングにアクセスできる。
var info = []
info.push('table.dataSrc = ' + table.dataSrc)
// recordset は ADO Recordset オブジェクト。
var rs = table.recordset
if (rs) {
  info.push('recordset.RecordCount = ' + rs.RecordCount)
  rs.MoveFirst()
  while (!rs.EOF) {
    info.push('- ' + rs.Fields('title').value + ' / ' + rs.Fields('author').value)
    rs.MoveNext()
  }
}
log.innerText = info.join('\n')
