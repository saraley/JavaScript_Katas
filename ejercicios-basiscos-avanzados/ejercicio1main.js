// main.js

// 1. Define tu superhéroe favorito
const miSuperheroeFavorito = "Hulk";

// 2. Define un número
const numeroFavorito = 50;

// 3. Define las dimensiones
const altura = 5;
const longitud = 10;

// 4. Calcula la suma (función reutilizable)
function sumar(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('sumar espera dos números');
    }
    return a + b;
}

// 5. Imprime los resultados
function imprimirResultados() {
    const suma = sumar(altura, longitud);
    console.log(`Superhéroe favorito: ${miSuperheroeFavorito}`);
    console.log(`Número favorito: ${numeroFavorito}`);
    console.log(`Altura: ${altura}`);
    console.log(`Longitud: ${longitud}`);
    console.log(`Suma de altura y longitud: ${suma}`);
}

imprimirResultados();