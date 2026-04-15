// examples/1 と同じ効果を、標準 CSS の filter / opacity で実装した例。

const photo = document.getElementById('photo')
const log = document.getElementById('log')

function apply(filter) {
  // 標準の CSS filter は関数のリスト (空白区切り)。
  photo.style.filter = filter
  // 不透明度は filter: opacity(...) でも良いが、opacity プロパティの方が軽量。
  photo.style.opacity = ''
  showInfo()
}

function applyOpacity(value) {
  photo.style.filter = ''
  photo.style.opacity = String(value)
  showInfo()
}

function showInfo() {
  // 標準には element.filters に相当するコレクションが無いので、
  // style.filter / getComputedStyle(...).filter の文字列を見る。
  const resolved = window.getComputedStyle(photo).filter
  log.textContent = `style.filter = ${photo.style.filter || '(none)'}\ncomputed filter = ${resolved}\nopacity = ${photo.style.opacity || '(default)'}`
}

document.getElementById('blur').addEventListener('click', () => apply('blur(4px)'))
document.getElementById('gray').addEventListener('click', () => apply('grayscale(100%)'))
document.getElementById('fade').addEventListener('click', () => applyOpacity(0.5))
document.getElementById('clear').addEventListener('click', () => apply(''))

showInfo()
