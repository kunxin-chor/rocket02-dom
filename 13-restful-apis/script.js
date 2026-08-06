document.querySelector("#searchBtn")
    .addEventListener("click", async function(){
        const pokemonName = document.querySelector("#searchTerms").value;
        const pokemon = await findPokemon(pokemonName);
        
        const ouputDiv = document.querySelector("#output");
        // populate the innerHTML with the search results
        ouputDiv.innerHTML = `
            <h1>${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}</h1>
            <ul>
                <li>Experience: ${pokemon.base_experience}</li>
            </ul>
            <img src="${pokemon.sprites.versions["generation-viii"]["brilliant-diamond-shining-pearl"].front_default}"/>
        `

    })