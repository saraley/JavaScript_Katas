const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
  // insert code
}
function findMutantByPower(mutants, power) {
  const foundMutants = [];

  for (let i = 0; i < mutants.length; i++) {
    if (mutants[i].power === power) {
      foundMutants.push(mutants[i].name);
    }
  }

  if (foundMutants.length === 0) {
    return `No se encontró ningún mutante con el poder "${power}".`;
  }

  if (foundMutants.length === 1) {
    return `Se encontró un mutante con el poder "${power}": ${foundMutants[0]}.`;
  }

  return `Se encontraron varios mutantes con el poder "${power}": ${foundMutants.join(', ')}.`;
}
console.log(findMutantByPower(mutants, 'telepathy'));
console.log(findMutantByPower(mutants, 'magnetism'));
console.log(findMutantByPower(mutants, 'flight'));

