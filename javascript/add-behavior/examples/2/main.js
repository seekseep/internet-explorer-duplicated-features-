// examples/1 と同じ「メモの永続化」を localStorage で実装した現行標準版。

const KEY = 'noteStore:note'

const note = document.getElementById('note')
const log = document.getElementById('log')

function loadNote() {
  const saved = localStorage.getItem(KEY)
  if (saved !== null) {
    note.value = saved
    log.textContent = 'loaded from localStorage'
  } else {
    log.textContent = 'localStorage is empty'
  }
}

document.getElementById('save').addEventListener('click', () => {
  localStorage.setItem(KEY, note.value)
  log.textContent = 'saved to localStorage'
})

document.getElementById('clear').addEventListener('click', () => {
  localStorage.removeItem(KEY)
  note.value = ''
  log.textContent = 'cleared localStorage'
})

loadNote()
