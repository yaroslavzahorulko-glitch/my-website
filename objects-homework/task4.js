const person = {
    firstName: "Іван",
    lastName: "Петренко",
    age: 20
};

person.email = "ivan@gmail.com";

delete person.age;

console.log(person);