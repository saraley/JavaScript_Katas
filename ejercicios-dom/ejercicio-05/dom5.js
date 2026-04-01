//Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html
//que imprima cada uno de los albums. Que tenga la apariencia de una web completa dentro de lo posible.
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
const ulElement = document.createElement('ul');
albums.forEach((album) => {
    const liElement = document.createElement('li'); 
    liElement.textContent = album;
    ulElement.appendChild(liElement);
});
document.body.appendChild(ulElement);
//Añade al menos algunos estilos con javascript para que la lista se vea mejor
ulElement.style.listStyleType = 'circle';
ulElement.style.padding = '20px';
ulElement.style.backgroundColor = '#f0f0f0';
ulElement.style.fontFamily = 'Arial, sans-serif';
ulElement.style.color = '#333';
ulElement.style.width = '300px';
ulElement.style.margin = '20px auto';
ulElement.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)';
const liElements = ulElement.querySelectorAll('li');
liElements.forEach((li) => {
    li.style.marginBottom = '10px';
    li.style.padding = '5px';
    li.style.backgroundColor = '#fff';
    li.style.borderRadius = '5px';
});
liElements.forEach((li, index) => {
    li.style.backgroundColor = index % 2 === 0 ? '#e0e0e0' : '#fff';
});