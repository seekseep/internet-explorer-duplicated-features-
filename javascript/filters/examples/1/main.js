// IE11 の progid:DXImageTransform フィルタと element.filters コレクションの例。
// Chromium ベースの Edge では progid: 文字列も element.filters も機能しないため動作しない。

var photo = document.getElementById('photo')
var log = document.getElementById('log')

function apply(filter) {
  // IE8 以降の標準モードでは -ms-filter 相当の style.filter に progid 文字列を代入する。
  photo.style.filter = filter
  showInfo()
}

function showInfo() {
  // element.filters は適用済みフィルタのコレクションで、item(i) や length が使える。
  var coll = photo.filters
  var n = coll ? coll.length : 0
  log.innerText = 'filters.length = ' + n + '\nstyle.filter = ' + photo.style.filter
}

document.getElementById('blur').attachEvent('onclick', function () {
  apply('progid:DXImageTransform.Microsoft.Blur(pixelradius=4)')
})
document.getElementById('gray').attachEvent('onclick', function () {
  apply('progid:DXImageTransform.Microsoft.BasicImage(grayscale=1)')
})
document.getElementById('fade').attachEvent('onclick', function () {
  apply('progid:DXImageTransform.Microsoft.Alpha(opacity=50)')
})
document.getElementById('clear').attachEvent('onclick', function () {
  apply('')
})

showInfo()
