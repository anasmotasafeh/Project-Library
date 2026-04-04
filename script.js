
const myLibrary = [];

function Book(id, title, author, pages) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
}

function addBookToLibrary(title, author, pages) {
  // take params, create a book then store it in the array
  myLibrary.push(new Book(crypto.randomUUID(), title, author, pages));
}


addBookToLibrary("book1", 'author1', 'pages1');
addBookToLibrary("book2", 'author2', 'pages2');
addBookToLibrary("book3", 'author3', 'pages3');
addBookToLibrary("book4", 'author4', 'pages4');

// console.log(myLibrary);

const books = document.querySelector('.books');

function displayBooks(){
  for(const b of myLibrary){
  let book = document.createElement("div");
  book.textContent = `ID: ${b.id} Title: ${b.title} Author: ${b.author} Pages: ${b.pages}`;
  books.appendChild(book);
  }
}



