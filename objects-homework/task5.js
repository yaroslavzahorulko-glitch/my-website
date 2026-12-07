const users = [
    {
        name: "Іван",
        email: "ivan@gmail.com",
        age: 20
    },
    {
        name: "Олена",
        email: "olena@gmail.com",
        age: 19
    },
    {
        name: "Андрій",
        email: "andriy@gmail.com",
        age: 21
    }
];

for (const { name, email, age } of users) {
    console.log("Ім'я:", name);
    console.log("Email:", email);
    console.log("Вік:", age);
    console.log("----------------");
}