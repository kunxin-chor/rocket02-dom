const BASE_API_URL = "https://pokeapi.co/api/v2/";

async function findPokemon(pokemonName) {
    const response = await axios.get(BASE_API_URL + `pokemon/${pokemonName}/`);
    return response.data;
}