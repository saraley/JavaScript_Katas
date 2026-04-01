//Desarrolla una función que reciba un país por parámetro y devuelva su capital.
//Utiliza un objeto para almacenar los países y sus capitales.
//La función debe manejar casos en los que el país no esté en la lista, devolviendo un mensaje adecuado.
const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};
function getCapital(country) {
  // insert code
  if(capitals.hasOwnProperty(country)){
    return capitals[country];
  } else {
    return `La capital de ${country} no está en la lista.`;
  }     
}
console.log(getCapital('Spain')); // Debería devolver 'Madrid'
console.log(getCapital('France')); // Debería devolver 'Paris'
console.log(getCapital('Brazil')); // Debería devolver 'La capital de Brazil no está en la lista.'

          