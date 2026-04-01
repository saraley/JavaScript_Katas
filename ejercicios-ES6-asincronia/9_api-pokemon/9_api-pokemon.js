const img = document.querySelector('.pokemon-image');
const loadPokemonButton = document.getElementById('load-pokemon');
//funcion para cargar pokemon
async function fetchRandomPokemon() {
    try {
        const randomId = Math.floor(Math.random() * 151) + 1; // Hay 898 pokémon en la Pokédex
//generar id aleatorio
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const pokemon = await response.json();
        return pokemon;
    } catch (error) {
        console.error('Error fetching Pokémon:', error);
        return null;
    }
//obtener un API
}

//muestra de imagen y nombre
function displayPokemon(pokemon) {
    if (pokemon) {
        img.src = pokemon.sprites.front_default;
        img.alt = pokemon.name;
    } else {
        img.src = '';
        img.alt = 'No Pokémon found';
    }
//atrapar por si hay error
}
loadPokemonButton.addEventListener('click', async () => {
    const pokemon = await fetchRandomPokemon();
    displayPokemon(pokemon);
});
