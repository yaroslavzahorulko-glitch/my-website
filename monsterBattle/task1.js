
// Гра «Битва з монстром»

const player = {
    name: "Герой",
    health: 100,
    attack: 20
};

const monster = {
    name: "Гоблін",
    health: 80,
    attack: 15
};

const inventory = ["Меч", "Щит", "Зілля здоров'я"];

let round = 1;

// Функція атаки гравця
function attack() {
    console.log(`${player.name} атакує монстра!`);

    monster.health -= player.attack;

    if (monster.health < 0) {
        monster.health = 0;
    }

    console.log(`Здоров'я монстра: ${monster.health} HP`);
}

// Функція атаки монстра
function monsterAttack() {
    if (monster.health > 0) {
        console.log(`${monster.name} атакує героя!`);

        player.health -= monster.attack;

        if (player.health < 0) {
            player.health = 0;
        }

        console.log(`Здоров'я героя: ${player.health} HP`);
    }
}

// Функція відображення стану
function showStatus() {
    console.log("\n--- Поточний стан ---");
    console.log(`${player.name}: ${player.health} HP`);
    console.log(`${monster.name}: ${monster.health} HP`);
}

// Початок гри
console.log("Гра «Битва з монстром»");

console.log(`\nГравець: ${player.name}`);
console.log(`Здоров'я: ${player.health} HP`);

console.log(`\nМонстр: ${monster.name}`);
console.log(`Здоров'я: ${monster.health} HP`);

console.log("\nІнвентар гравця:");
console.log(inventory);

// Цикл битви
while (player.health > 0 && monster.health > 0) {
    console.log(`\n=== Раунд ${round} ===`);

    attack();

    if (monster.health > 0) {
        monsterAttack();
    }

    showStatus();

    round++;
}

// Визначення переможця
if (player.health > 0) {
    console.log("\n🏆 Перемога!");
    console.log(`${player.name} переміг монстра!`);
} else {
    console.log("\n💀 Поразка!");
    console.log(`${player.name} програв битву.`);
}
