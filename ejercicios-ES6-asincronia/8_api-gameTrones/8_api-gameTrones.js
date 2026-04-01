//Para obtener los datos con los que jugar necesitaremos estudiar la documentación de la API y buscar la url necesaria para los datos que queramos, para este paso os pedimos que de verdad os esforcéis buscándola en la documentación, queremos la url que me traiga los datos de todos los personajes de GOT, sin embargo, en la slide siguiente tendréis la url directa de esos datos.
//URL de la documentación (para que indaguéis): https://thronesapi.com/
//Esta sería la URL final (la que deberéis utilizar para vuestra petición):
//https://thronesapi.com/api/v2/Characters

const characterList = document.getElementById('character-list');
const loadCharactersButton = document.getElementById('load-characters');
if(typeof d0cument !== 'undefined'){
    const characterList = document.getElementById('character-list');
    const loadCharactersButton = document.getElementById('load-characters');
}
async function fetchCharacters() {
    try {
        const response = await fetch('https://thronesapi.com/api/v2/Characters');  
        if (!response.ok) {
            
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const characters = await response.json();
        return characters;
    } catch (error) {
        console.error('Error fetching characters:', error);
        return [];
    }       
}
function displayCharacters(characters) {
    characterList.innerHTML = '';
    characters.forEach(character => {
        const listItem = document.createElement('li');
        listItem.textContent = `${character.firstName} ${character.lastName} - ${character.title}`;
        characterList.appendChild(listItem);
    });
}
loadCharactersButton.addEventListener('click', async () => {
    const characters = await fetchCharacters();
    displayCharacters(characters);
});//Una vez que tengáis la URL, debéis hacer una petición fetch a esa URL para obtener los datos de los personajes. Recordad que fetch es una operación asíncrona, por lo que deberéis manejarla con promesas (usando .then() y .catch()) o con async/await.
//Una vez que tengáis los datos, debéis mostrarlos en el HTML de alguna manera. Podéis crear una lista desordenada (<ul>) y añadir cada personaje como un elemento de la lista (<li>), mostrando al menos su nombre y título.
//Además, añadid un botón en el HTML que, al ser clicado, dispare la función que hace la petición fetch y muestra los datos en el HTML. De esta manera, los datos solo se cargarán cuando el usuario lo decida.