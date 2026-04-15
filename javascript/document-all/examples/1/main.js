// IE11 の document.all を使った要素取得例。
// Chromium ベースの Edge では document.all は "willful violation" として falsy 扱いされ、
// .item() / .tags() は未定義のため動作しない。

var btn = document.all['btn']
var log = document.all.item('log')

btn.attachEvent('onclick', function () {
  var lines = []

  // ID での取得: document.all[id] / document.all(id)
  var title = document.all['title']
  lines.push('title.id=' + title.id + ' text=' + title.innerText)

  // タグ名での取得: document.all.tags(tag)
  var paragraphs = document.all.tags('p')
  lines.push('p.length=' + paragraphs.length)
  for (var i = 0; i < paragraphs.length; i++) {
    lines.push('  [' + i + '] ' + paragraphs.item(i).innerText)
  }

  // 数値インデックスでのアクセス
  lines.push('first element tag=' + document.all.item(0).tagName)

  log.innerText = lines.join('\n')
})
