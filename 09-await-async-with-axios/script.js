// const promise = axios.get("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt");
// promise.then(function(response){
//     console.log(response.data);
// })
async function fetchData() {
    const response = await axios.get("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt");
    console.log(response.data);
    const mainDiv = document.querySelector("#main");
    mainDiv.innerHTML = response.data;
}
fetchData();