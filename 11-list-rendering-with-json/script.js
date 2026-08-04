async function loadData() {
    const response = await axios.get("books.json");
    const books = response.data;
    return books;
}

/**
 * 
 * @param {[{
 *   title: String,
 *   author: String,
 *   pages: Number
 * }]} books Array of book objects
 */
async function renderBooks(books) {
    const bookList = document.querySelector("#bookList");
    bookList.innerHTML = ""; // remove all existing books
    for (let eachBook of books) {
        const divElement = document.createElement('div');
        divElement.className = "border border-5";
        divElement.innerHTML = `
           <ul>
            <li>Title: ${eachBook.title}</li>
            <li>Author: ${eachBook.author}</li>
            <li>Pages: ${eachBook.pages}</li>
        </ul>
        `
        bookList.appendChild(divElement);
    }
}

document.addEventListener("DOMContentLoaded", async function () {
    const books = await loadData();
    renderBooks(books);
})

