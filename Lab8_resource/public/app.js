let allBooks = [];

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();

  allBooks = books; // ⭐ สำคัญมาก

  renderBooks(books);
}

function renderBooks(books) {
  const el = document.getElementById("book-list");
  el.innerHTML = books
    .map(
      (b) => `
      <div>
        ${b.bookNo}. ${b.bookName}
        <form action="/books/delete" method="POST" style="display:inline">
          <input type="hidden" name="bookNo" value="${b.bookNo}" />
          <button type="submit">Delete</button>
        </form>
      </div>
    `
    )
    .join("");
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  document.getElementById("search").addEventListener("input", (e) => {
    const keyword = e.target.value.trim().toLowerCase();

    if (!keyword) {
      renderBooks(allBooks);
      return;
    }

    const filtered = allBooks.filter(book =>
      book.bookName.toLowerCase().includes(keyword)
    );

    renderBooks(filtered);
  });
});
