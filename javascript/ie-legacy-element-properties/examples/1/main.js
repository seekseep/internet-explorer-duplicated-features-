// IE11 でのみ動く、要素の IE 独自プロパティを直に読み出す例。
// Chromium 版 Edge では canHaveHTML / isTextEdit / scopeName / tagUrn / uniqueID は undefined。

var target = document.getElementById('target')
var log = document.getElementById('log')

function dump() {
  var lines = []
  lines.push('tagName     = ' + target.tagName)
  lines.push('canHaveHTML = ' + target.canHaveHTML)
  lines.push('isTextEdit  = ' + target.isTextEdit)
  lines.push('scopeName   = ' + target.scopeName)
  lines.push('tagUrn      = ' + target.tagUrn)
  lines.push('uniqueID    = ' + target.uniqueID)
  // outerText の getter は innerText 相当 (IE 独自)。
  lines.push('outerText   = ' + target.outerText)
  log.innerText = lines.join('\n')
}

document.getElementById('run').attachEvent('onclick', dump)
dump()
