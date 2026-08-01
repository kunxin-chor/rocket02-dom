const fruits = ["Apples", "Bananas", "Oranges", "Pears"];

const drinks = [
    {
        "name":"Watermelon Milk Shake",
        "price":7.99,
        "nutriGrade":"D",
        "imageUrl":"https://picsum.photos/id/236/300/200",
    },
    {
        "name":"Oranges Apple Juice",
        "price":6.99,
        "nutriGrade":"C",
         "imageUrl":"https://picsum.photos/id/237/300/200",
    },
    {
        "name":"Chinese Herb Bubble Tea",
        "price":12.99,
        "nutriGrade":"B",
         "imageUrl":"https://picsum.photos/id/238/300/200",
    }
]

// Take the array
// Each fruit will be added to ul#fruita as an <li>
for (let f of fruits) {
    const liElement = document.createElement('li');
    liElement.innerHTML = f;

    const fruitList = document.querySelector("#fruits");
    fruitList.appendChild(liElement);
}

const drinkDiv = document.querySelector("#drinks");

// For loop for the product
for (let d of drinks) {
    // use createElement for the outermost element
    const cardDiv = document.createElement("div");
    cardDiv.className = "card";
    cardDiv.style.width = "18rem";

    cardDiv.innerHTML = `<img src="${d.imageUrl}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${d.name}</h5>
                    <p class="card-text">
                        <ul>
                            <li>Price: $${d.price}</li>
                            <li>NutriGrade: ${d.nutriGrade}</li>
                        </ul>
                    </p>
                </div>`

    drinkDiv.appendChild(cardDiv);

}