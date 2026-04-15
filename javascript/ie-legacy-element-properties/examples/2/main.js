// IE 独自プロパティを機能検出しつつ、無ければ標準 API で代替値を返す例。

const VOID_TAGS = new Set([
  'AREA',
  'BASE',
  'BR',
  'COL',
  'EMBED',
  'HR',
  'IMG',
  'INPUT',
  'LINK',
  'META',
  'PARAM',
  'SOURCE',
  'TRACK',
  'WBR',
])

const target = document.getElementById('target')
const log = document.getElementById('log')

function inspect(el) {
  return {
    tagName: el.tagName,
    // canHaveHTML は非標準。void 要素でないかどうかで代替。
    canHaveHTML: 'canHaveHTML' in el ? el.canHaveHTML : !VOID_TAGS.has(el.tagName),
    // isTextEdit / TextRange は廃止。テキスト編集可否は contentEditable や input 種別で判断する。
    isTextEdit: 'isTextEdit' in el ? el.isTextEdit : false,
    // scopeName は標準の element.prefix で近い情報が取れる (HTML では null)。
    scopeName: el.prefix ?? 'HTML',
    // tagUrn は namespaceURI で代替。
    tagUrn: el.namespaceURI,
    // uniqueID は自前採番。既に id があればそれを使う。
    uniqueID: el.id || (el.id = `uid-${crypto.randomUUID()}`),
    // outerText は標準化済。setter は要素置換である点に注意。
    outerText: el.outerText,
  }
}

function dump() {
  const info = inspect(target)
  log.textContent = Object.entries(info)
    .map(([k, v]) => `${k.padEnd(11)} = ${v}`)
    .join('\n')
}

document.getElementById('run').addEventListener('click', dump)
dump()
