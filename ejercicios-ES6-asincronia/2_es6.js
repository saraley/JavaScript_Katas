//2.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList1 = [32, 54, 21, 64, 75, 43]
const pointsListCopy = [...pointsList1];
console.log(pointsListCopy);
//2.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy1};
console.log(toyCopy);

//2.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando
//spread operatos.
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const mergedPointsList = [...pointsList, ...pointsLis2];
console.log(mergedPointsList);

//2.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos
//con spread operators.
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const mergedToy = {...toy, ...toyUpdate};
console.log(mergedToy);
//2.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2
//pero sin editar el array inicial. De nuevo, usando spread operatos.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsCopy = [...colors];
colorsCopy.splice(2, 1);
console.log(colorsCopy);
console.log(colors);
