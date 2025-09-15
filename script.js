const myLibrary = []
const form = document.getElementById('add-book-form')
const listBooks = document.getElementById('book-list')

function Book(id, autor, titulo, numDePaginas, read) {
  this.id = id
  this.autor = autor
  this.titulo = titulo
  this.numDePaginas = numDePaginas
  this.read = read
}

function addBookToLibrary(autor, titulo, numDePaginas, read) {
  const id = crypto.randomUUID()
  const newBook = new Book(id, autor, titulo, numDePaginas, read)
  myLibrary.push(newBook)
  renderBooks()
}

form.addEventListener('submit', event => {
  event.preventDefault()
  const autor = document.getElementById('autor').value
  const titulo = document.getElementById('titulo').value
  const numDePaginas = document.getElementById('numDePaginas').value
  const read = document.getElementById('read').checked

  addBookToLibrary(autor, titulo, numDePaginas, read)
  form.reset()
})

function renderBooks() {
  listBooks.innerHTML = '' // limpa antes de renderizar

  for (const book of myLibrary) {
    const li = document.createElement('li')
    li.className = 'book-item'
    li.textContent = `${book.titulo} - ${book.autor} (${
      book.numDePaginas
    } páginas) - ID: ${book.id} - ${book.read ? 'Lido' : 'Não lido'} `

    const btnChangeRead = document.createElement('button')
    btnChangeRead.className = 'btn-change-read'
    btnChangeRead.textContent = 'Mudar'
    btnChangeRead.addEventListener('click', () => {
      book.read = !book.read
      renderBooks()
    })

    const btnExcluir = document.createElement('button')
    btnExcluir.className = 'btn-excluir'
    btnExcluir.textContent = 'Excluir'
    btnExcluir.addEventListener('click', () => {
      const index = myLibrary.findIndex(b => b.id === book.id)
      if (index !== -1) {
        myLibrary.splice(index, 1)
        renderBooks()
      }
    })

    li.appendChild(btnChangeRead)
    li.appendChild(btnExcluir)
    listBooks.appendChild(li)
  }
}
