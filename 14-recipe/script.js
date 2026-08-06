document.querySelector("#searchBtn")
    .addEventListener("click", async function () {
        const cuisine = document.querySelector("#cuisine").value;
        const difficulty = document.querySelector("#difficulty").value;

        const recipes = await findRecipes(cuisine, difficulty);

        renderRecipes(recipes);

    })

function renderDietaryTags(dietaryTags) {
    let buffer = "";
    for (let t of dietaryTags) {
        buffer += `<span class="badge rounded-pill text-bg-success">${t}</span>`
    }
    return buffer;
}

function renderRecipes(recipes) {
    const allRecipeDiv = document.querySelector("#allRecipes");
    allRecipeDiv.innerHTML = "";

    for (let r of recipes) {
        const newLiElement = document.createElement("li");
        newLiElement.className = "list-group-item";
        newLiElement.innerHTML = `
              <h3>${r.name}</h3>
                <div>
                    <span class="badge rounded-pill text-bg-primary">${r.meal_type}</span>
                </div>
                <div>
                    ${
                        // renderDietaryTags(r.dietary_tags)
                        r.dietary_tags.map(function(t){
                            return `<span class="badge rounded-pill text-bg-success">${t}</span>`
                        }).join(" ")
                    }
                    <div class="mt-2">
                        ${r.description}
                    </div>
                </div>
        
        `

        allRecipeDiv.appendChild(newLiElement);
    }
}