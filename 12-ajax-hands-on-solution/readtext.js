// document.addEventListener("DOMContentLoaded", async function () {
//     const response = await axios.get("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/refs/heads/master/messages.txt");
//     const outputDiv = document.querySelector("#output");
//     outputDiv.innerHTML = response.data;
// })

 function fetchData() {
    const response = await axios.get("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/refs/heads/master/messages.txt");
    const outputDiv = document.querySelector("#output");
    outputDiv.innerHTML = response.data;
}
fetchData();