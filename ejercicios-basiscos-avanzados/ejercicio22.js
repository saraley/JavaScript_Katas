const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
    { name: "Heura", isVegan: true },
    { name: "Salmon", isVegan: false },
    { name: "Tofu", isVegan: true },
    { name: "Burger", isVegan: false },
    { name: "Rice", isVegan: true },
    { name: "Pasta", isVegan: true },
];

// Usar un for para reemplazar comidas no veganas por frutas sin duplicados
let fruitIndex = 0;
for (let i = 0; i < foodSchedule.length; i++) {
    if (!foodSchedule[i].isVegan && fruitIndex < fruits.length) {
        // Reemplazamos el elemento completo por la fruta siguiente disponible
        foodSchedule[i] = fruits[fruitIndex];
        fruitIndex++;
    }
}

console.log(foodSchedule);