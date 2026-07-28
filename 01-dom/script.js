

const changeButton = document.querySelector("#changeBtn");
// add an event listener to an element
// event: what users can do to the HTML elements
// an event listener allows a function to be called (i.e executed)
// when a specific event happens on the element
changeButton.addEventListener("click", function () {
    // allows us an element by the element name
    const header = document.querySelector("h1");
    // change its background color
    header.style.backgroundColor = "green";
    header.innerHTML = "Sakura Japanese Seafood Resturant";

    // select all the recommendations with querySelectorAll
    const recommendations = document.querySelectorAll("li");
    console.log(recommendations);

    // to manipulate each element of the array, we use a for loop
    for (let r of recommendations) {
        r.style.backgroundColor = "yellow";
    }

    // select the best selling item and change its
    // font color to red
    const bestSeller = document.querySelector("#best-seller");
    bestSeller.style.color = "red";

    // to select more than one element with the same class
    // we must use querySelectorAll
    const featured = document.querySelectorAll(".featured-promotion");
    // .forEach is a function that arrays can use
    // the first parameter is a function that is applied to each element in the array
    featured.forEach(function (f) {
        f.style.textDecoration = "underline";
    })
})