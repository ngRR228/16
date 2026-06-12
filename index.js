// =========================
// Задача 1. Базовый класс
// =========================

class Figure {
    getArea() {
        return 0;
    }
}

class Circle extends Figure {
    constructor(radius) {
        super();
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius ** 2;
    }
}

const circle = new Circle(5);
console.log("Площадь круга:", circle.getArea());


// =========================
// Задача 2. Транспортные средства
// =========================

class Transport {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
}

class Car extends Transport {
    constructor(brand, year, doors) {
        super(brand, year);
        this.doors = doors;
    }
}

class Bike extends Transport {
    constructor(brand, year, type) {
        super(brand, year);
        this.type = type;
    }
}

const car = new Car("Toyota", 2022, 4);
const bike = new Bike("Yamaha", 2021, "Спортивный");

console.log(car);
console.log(bike);


// =========================
// Задача 3. Работники
// =========================

class Employee {
    constructor(name) {
        this.name = name;
    }

    calculateSalary() {
        return 0;
    }
}

class Manager extends Employee {
    constructor(name, salary, bonus) {
        super(name);
        this.salary = salary;
        this.bonus = bonus;
    }

    calculateSalary() {
        return this.salary + this.bonus;
    }
}

class Developer extends Employee {
    constructor(name, hours, rate) {
        super(name);
        this.hours = hours;
        this.rate = rate;
    }

    calculateSalary() {
        return this.hours * this.rate;
    }
}

const manager = new Manager("Иван", 5000, 1500);
const developer = new Developer("Анна", 160, 40);

console.log(manager.calculateSalary());
console.log(developer.calculateSalary());


// =========================
// Задача 4. Животные
// =========================

class Animal {
    sound() {
        console.log("Животное издает звук");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Мяу");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Гав");
    }
}

class Cow extends Animal {
    sound() {
        console.log("Муу");
    }
}

new Cat().sound();
new Dog().sound();
new Cow().sound();


// =========================
// Задача 5. Геометрические фигуры
// =========================

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }
}

const square = new Square(4);

console.log(square.getArea());
console.log(square.getPerimeter());


// =========================
// Задача 6. Библиотека
// =========================

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
}

class Fiction extends Book {
    constructor(title, author, genre) {
        super(title, author);
        this.genre = genre;
    }
}

class NonFiction extends Book {
    constructor(title, author, subject) {
        super(title, author);
        this.subject = subject;
    }
}

const fiction = new Fiction(
    "Гарри Поттер",
    "Дж. Роулинг",
    "Фэнтези"
);

const nonFiction = new NonFiction(
    "История мира",
    "Автор",
    "История"
);

console.log(fiction);
console.log(nonFiction);


// =========================
// Задача 7. Магазин
// =========================

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getPrice() {
        return this.price;
    }
}

class DiscountedProduct extends Product {
    constructor(name, price, discount) {
        super(name, price);
        this.discount = discount;
    }

    getPrice() {
        return this.price - this.price * this.discount / 100;
    }
}

class PremiumProduct extends Product {
    constructor(name, price, extraCharge) {
        super(name, price);
        this.extraCharge = extraCharge;
    }

    getPrice() {
        return this.price + this.extraCharge;
    }
}

const product1 = new DiscountedProduct("Ноутбук", 1000, 20);
const product2 = new PremiumProduct("VIP Ноутбук", 1000, 500);

console.log(product1.getPrice());
console.log(product2.getPrice());


// =========================
// Задача 8. Учебные заведения
// =========================

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    constructor(name, age, group) {
        super(name, age);
        this.group = group;
    }

    study() {
        console.log(`${this.name} учится`);
    }
}

class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }

    teach() {
        console.log(`${this.name} преподает ${this.subject}`);
    }
}

const student = new Student("Олег", 18, "JS-101");
const teacher = new Teacher("Мария", 35, "JavaScript");

student.study();
teacher.teach();


// =========================
// Задача 9. Многоуровневое наследование
// =========================

class AnimalBase {
    eat() {
        console.log("Животное ест");
    }
}

class Mammal extends AnimalBase {
    walk() {
        console.log("Млекопитающее ходит");
    }
}

class DogAnimal extends Mammal {
    bark() {
        console.log("Собака лает");
    }
}

const dogAnimal = new DogAnimal();

dogAnimal.eat();
dogAnimal.walk();
dogAnimal.bark();


// =========================
// Задача 10. Абстрактный класс
// =========================

class Shape {
    getArea() {
        throw new Error(
            "Метод getArea() должен быть реализован"
        );
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }

    getArea() {
        return (this.base * this.height) / 2;
    }
}

class RectangleShape extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}

const triangle = new Triangle(10, 5);
const rectangleShape = new RectangleShape(8, 4);

console.log("Площадь треугольника:", triangle.getArea());
console.log("Площадь прямоугольника:", rectangleShape.getArea());