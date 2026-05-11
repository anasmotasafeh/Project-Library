// ===== STATE =====
const myLibrary = [];

// ===== MODEL =====
function Book(id, title, author, pages, isRead = "No") {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = this.isRead === "Yes" ? "No" : "Yes";
};

// ===== DOM =====
const booksContainer = document.querySelector(".books");
const dialog = document.querySelector("dialog");
const form = document.querySelector("form");
const requiredFields = form.querySelectorAll("input[required]");

// ===== RENDER =====
function renderBooks() {
  booksContainer.innerHTML = "";

  myLibrary.forEach((book) => {
    const bookEl = document.createElement("div");
    bookEl.classList.add("book-card");

    bookEl.innerHTML = `
      <p><strong>ID:</strong> ${book.id}</p>
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.isRead}</p>

      <button class="toggle-read" data-id="${book.id}">
        Toggle Read
      </button>

      <button class="delete-book" data-id="${book.id}">
        Delete
      </button>
    `;

    booksContainer.appendChild(bookEl);
  });
}

// ===== HELPERS =====
function createBookFromForm(formData) {
  return new Book(
    crypto.randomUUID(),
    formData.get("title"),
    formData.get("author"),
    formData.get("pages"),
    formData.get("isRead") ? "Yes" : "No",
  );
}

function findBookIndexById(id) {
  return myLibrary.findIndex((b) => b.id === id);
}

// ===== EVENTS =====

requiredFields.forEach((f) => {
  f.addEventListener("input", (e) => {
    f.setCustomValidity("");
  });
  f.addEventListener("invalid", (e) => {
    if (f.validity.valueMissing) {
      f.setCustomValidity(`The ${f.name} field must be filled!`);
    } else {
      f.setCustomValidity("");
    }
  });
});

// Submit form (add book)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const newBook = createBookFromForm(formData);

  myLibrary.push(newBook);

  form.reset();
  dialog.close();
  renderBooks();
});

// Handle all clicks (event delegation)
booksContainer.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  const index = findBookIndexById(id);
  if (index === -1) return;

  // Delete
  if (e.target.classList.contains("delete-book")) {
    myLibrary.splice(index, 1);
  }

  // Toggle read
  if (e.target.classList.contains("toggle-read")) {
    myLibrary[index].toggleRead();
  }

  renderBooks();
});

// ===== INIT =====
renderBooks();
