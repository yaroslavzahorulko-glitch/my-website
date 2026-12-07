const car1 = {
    brand: "Volkswagen",
    model: "Golf 5",
    year: 2005
};

const car2 = {
    brand: "Opel",
    model: "Omega A",
    owner: 1993
};

const car3 = {
    ...car1,
    ...car2
};

console.log(car3);