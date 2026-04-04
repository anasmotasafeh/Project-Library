


const myLibrary = [];

function Book(id, name, author, pages) {
  this.id = id;
  this.name = name;
  this.author = author;
  this.pages = pages;
}

function addBookToLibrary(name, author, pages) {
  // take params, create a book then store it in the array
  myLibrary.push(new Book(crypto.randomUUID(), name, author, pages));
}


addBookToLibrary("book1", 'author1', 'pages1');
addBookToLibrary("book2", 'author2', 'pages2');
addBookToLibrary("book3", 'author3', 'pages3');
addBookToLibrary("book4", 'author4', 'pages4');


console.log(myLibrary)