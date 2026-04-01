// 2.1 Inserta dinamicamente en un html un div vacio con javascript.
const divEmpty = document.createElement('div');
document.body.appendChild(divEmpty);    
console.log(divEmpty);
// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const divWithP = document.createElement('div');
const p = document.createElement('p');
divWithP.appendChild(p);
document.body.appendChild(divWithP);
console.log(divWithP);
// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un
//        loop con javascript.
const divWith6P = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const pLoop = document.createElement('p');
    divWith6P.appendChild(pLoop);
}
document.body.appendChild(divWith6P);
console.log(divWith6P);
// 2.4 Inserta dinamicamente con javascript en un html una p con el
//         texto 'Soy dinámico!'.
const pDynamic = document.createElement('p');
pDynamic.textContent = 'Soy dinámico!';
document.body.appendChild(pDynamic);
console.log(pDynamic); 

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2 = document.querySelector('.fn-insert-here');
h2.textContent = 'Wubba Lubba dub dub';
console.log(h2);
// 2.6 Basandote en el siguiente array crea una lista ul > li con
// los textos del array.
// const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement('ul');
apps.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
});
document.body.appendChild(ul);
console.log(ul);    

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const elementsToRemove = document.querySelectorAll('.fn-remove-me');
elementsToRemove.forEach(element => {
    element.remove();
});
console.log(elementsToRemove);
// Comprueba que ya no existen en el html los nodos con la clase .fn-remove-me
console.log(document.querySelectorAll('.fn-remove-me')); // Debería ser una NodeList vacía
// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
        //Recuerda que no solo puedes insertar elementos con .appendChild.
const divs = document.querySelectorAll('div');
const pMiddle = document.createElement('p');
pMiddle.textContent = 'Voy en medio!';
document.body.insertBefore(pMiddle, divs[1]);
console.log(pMiddle);

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase
        //.fn-insert-here
const divsInsertHere = document.querySelectorAll('div.fn-insert-here');
divsInsertHere.forEach(div => {
    const pInside = document.createElement('p');    
    pInside.textContent = 'Voy dentro!';
    div.appendChild(pInside);
    console.log(pInside);
});
