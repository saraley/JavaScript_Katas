const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind);
  if (index !== -1) {
    return { found: true, position: index };
  } else {
    return { found: false };
  }
}

// Pruebas
console.log(nameFinder(names, 'Bruce'));  // { found: true, position: 7 }
console.log(nameFinder(names, 'Diana'));  // { found: false }
