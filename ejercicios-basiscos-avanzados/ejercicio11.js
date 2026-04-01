const mixedElements = [
    6,
    1,
    "Marvel",
    1,
    "hamburguesa",
    "10",
    "Prometeo",
    8,
    "Hola mundo",
];

function averageWord(list) {
    let suma = 0;
    for (let i = 0; i < list.length; i++) {
        if (typeof list[i] === "number") {
            suma += list[i]; // si es número, suma el número
        } else if (typeof list[i] === "string") {
            suma += list[i].length; // si es string, suma la longitud
        }
    }
    return suma / list.length;
}

// Prueba
console.log(averageWord(mixedElements)); // Resultado promedio mezclado