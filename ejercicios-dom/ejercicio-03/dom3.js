//1.1 Basandote en el array siguiente, crea una lista ul > li
//dinámicamente en el html que imprima cada uno de los paises.
// const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul = document.createElement('ul');
countries.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    ul.appendChild(li);
});
document.body.appendChild(ul);
//1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const elementToRemove = document.querySelector('.fn-remove-me');
if (elementToRemove) {
    elementToRemove.remove();
}
//1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
//en el div de html con el atributo data-function="printHere".
//const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const divPrintHere = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    ulCars.appendChild(li);
});
divPrintHere.appendChild(ulCars);
//1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento

//h4 para el titulo y otro elemento img para la imagen.
const countriesWithImages = [
       {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
       {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
       {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
       {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
        {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
//1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
for (let i = 0; i < countriesWithImages.length; i++) {
    const div = document.createElement('div');
    const h4 = document.createElement('h4');    
    h4.textContent = countriesWithImages[i].title;
    const img = document.createElement('img');
    img.src = countriesWithImages[i].imgUrl;
    div.appendChild(h4);
    div.appendChild(img);
    document.body.appendChild(div);
}
//1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
const buttonRemoveLast = document.createElement('button');
buttonRemoveLast.textContent = 'Eliminar último div';
document.body.appendChild(buttonRemoveLast);
//elemento de la serie de divs.
buttonRemoveLast.addEventListener('click', () => {
    const divs = document.querySelectorAll('div');                            
    if (divs.length > 0) {
        divs[divs.length - 1].remove();
    }
});
//1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
//divs que elimine ese mismo elemento del html.
const divs = document.querySelectorAll('div');
divs.forEach(div => {
    const buttonRemove = document.createElement('button');  
      buttonRemove.textContent = 'Eliminar este div';
      div.appendChild(buttonRemove);
      buttonRemove.addEventListener('click', () => {
          div.remove();
      }
      );
}

);