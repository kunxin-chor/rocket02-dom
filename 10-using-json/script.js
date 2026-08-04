async function fetchData() {
    // if axios is fetching a json file
    const response = await axios.get("data.json");
    // the response.data will automatically be a JavaScript object
    console.log(response.data);
    const book = response.data.book;
    const author = response.data.author;
    console.log(book, author);

    const ulElement = document.createElement("ul");
    ulElement.innerHTML=`
        <li>Book Name: ${response.data.book}</li>
        <li>Author: ${response.data.author}</li>
        <li>Pages: ${response.data.pages}</li>
        <li>Borrowed: ${response.data.borrowed}</li>
    `

    const mainDiv = document.querySelector("#main");
    mainDiv.appendChild(ulElement);

}

fetchData();