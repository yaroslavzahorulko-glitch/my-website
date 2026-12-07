
// Обране число
const number = 5;

console.log("Таблиця множення (цикл for):");

// Цикл for
for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

console.log("Таблиця множення (цикл while):");

// Цикл while
let i = 1;

while (i <= 10) {
    console.log(`${number} x ${i} = ${number * i}`);
    i++;
}
