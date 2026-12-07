
// Битва з монстром з використанням ООП

// Батьківський клас
class Character {
    #health;

    constructor(name, health, attackPower) {
        this.name = name;
        this.#health = health;
        this.attackPower = attackPower;
    }

    // Отримання здоров'я персонажа
    get health() {
        return this.#health;
    }

    // Атака іншого персонажа
    attack(target) {
        console.log(`${this.name} атакує ${target.name}!`);
        target.takeDamage(this.attackPower);
        console.log(`Здоров'я ${target.name}: ${target.health} HP`);
    }

    // Отримання шкоди
    takeDamage(damage) {
        this.#health -= damage;

        if (this.#health < 0) {
            this.#health = 0;
        }
    }

    // Перевірка, чи персонаж живий
    isAlive() {
        return this.#health > 0;
    }

    // Виведення стану персонажа
    showStatus() {
        console.log(`${this.name}: ${this.#health} HP`);
    }
}

// Клас гравця
class Player extends Character {
    constructor(name) {
        super(name, 100, 20);
        this.inventory = ["Меч", "Щит", "Зілля здоров'я"];
    }
}

// Клас монстра
class Monster extends Character {
    constructor(name) {
        super(name, 80, 15);
    }
}

// Створення персонажів
const player = new Player("Герой");
const monster = new Monster("Гоблін");

let round = 1;

// Початок гри
console.log("Гра «Битва з монстром»");

console.log(`\nГравець: ${player.name}`);
console.log(`Здоров'я: ${player.health} HP`);

console.log(`\nМонстр: ${monster.name}`);
console.log(`Здоров'я: ${monster.health} HP`);

console.log("\nІнвентар гравця:");
console.log(player.inventory);

// Цикл битви
while (player.isAlive() && monster.isAlive()) {
    console.log(`\n=== Раунд ${round} ===`);

    player.attack(monster);

    if (monster.isAlive()) {
        monster.attack(player);
    }

    console.log("\n--- Поточний стан ---");
    player.showStatus();
    monster.showStatus();

    round++;
}

// Визначення переможця
if (player.isAlive()) {
    console.log("\n🏆 Перемога!");
    console.log(`${player.name} переміг монстра!`);
} else {
    console.log("\nПоразка!");
    console.log(`${player.name} програв битву.`);
}
