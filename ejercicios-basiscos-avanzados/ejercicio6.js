// 1.1 Bucle for de 0 a 9 mostrando i por consola
for (let i = 0; i <= 9; i++) {
    console.log(i);
}

// 1.2 Bucle for de 0 a 9 mostrando i solo si i es par
for (let i = 0; i <= 9; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 1.3 Bucle para contar ovejas 10 vueltas
for (let i = 1; i <= 10; i++) {
    if (i < 10) {
        console.log('Intentando dormir 🐑');
    } else {
        console.log('¡Dormido!');
    }
}