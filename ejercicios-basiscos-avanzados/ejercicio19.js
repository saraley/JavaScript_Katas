const toys = [
    { id: 5, name: 'Transformers' },
    { id: 11, name: 'LEGO' },
    { id: 23, name: 'Hot Wheels' },
    { id: 40, name: 'Rascador de gato' },
    { id: 40, name: 'FurReal Friends gato interactivo' },
    { id: 60, name: 'Nerf Blaster' },
    { id: 71, name: 'Sylvanian Families - Familia gato' }
];

// Crear un nuevo array con los juguetes que NO incluyan la palabra "gato"
const toysWithoutGato = [];
for (const toy of toys) {
    if (!toy.name.toLowerCase().includes('gato')) {
        toysWithoutGato.push(toy);
    }
}

console.log('Original:', toys);
console.log('Sin "gato":', toysWithoutGato);