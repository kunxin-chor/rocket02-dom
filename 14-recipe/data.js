const BASE_API_URL = "https://recipeapi.io/api/v1/recipes";
const API_KEY = "sk_live_gwbOOdHCC1j57MY5ppRvzqtO3IxjBNOv6HB53NOAa972c1e9";

async function findRecipes(cuisine, difficulty, per_page=10) {
    const response = await axios.get(BASE_API_URL, {
        params: {
            "cuisine": cuisine,
            "difficulty":  difficulty,
            "per_page": per_page

        },
        headers: {
            "Authorization":"Bearer " + API_KEY
        }
    })
    return response.data.data;
}