const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  if (!Array.isArray(numberList) || numberList.length === 0) {
    throw new Error("Input must be a non-empty array");
  }
  const suma = numberList.reduce((acc, num) => acc + num, 0);
  return suma / numberList.length;
}

console.log(average(numbers)); // Resultado: 20.571428571428573