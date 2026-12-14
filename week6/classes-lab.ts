
export {};

//task 1: A basic class
class Book {
    title: string;
    author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    getInfo(): string {
        return this.title + " by " + this.author;
    }
}

console.log("Task 1");
const book1 = new Book("TypeScript Basics", "Asha");
console.log(book1.getInfo());
console.log();


//task 2: Access modifiers and readonly
class LibraryMember {
    readonly memberId: string;
    private borrowedCount = 0;

    constructor(memberId: string) {
        this.memberId = memberId;
    }

    borrow(): void {
        if (this.borrowedCount >= 3) {
            console.log("Limit reached: you can borrow only 3 books");
        } else {
            this.borrowedCount++;
        }
    }

    getBorrowedCount(): number {
        return this.borrowedCount;
    }
}

console.log("Task 2");
const member1 = new LibraryMember("M-101");

member1.borrow();
member1.borrow();
member1.borrow();
member1.borrow();

console.log(member1.memberId + " has borrowed " + member1.getBorrowedCount());

// these should produce TypeScript errors
// member1.memberId = "M-102";
// console.log(member1.borrowedCount);

console.log();


//task 3: Parameter properties
class Laptop {
    constructor(public brand: string, private price: number) {}

    priceAfterDiscount(percent: number): number {
        return this.price - (this.price * percent / 100);
    }
}

console.log("Task 3");
const laptop1 = new Laptop("Dell", 50000);
console.log(laptop1.brand + " after 10% discount: " + laptop1.priceAfterDiscount(10));
console.log();


//task 4: Getters and setters
class Result {
    private _score = 0;

    set score(value: number) {
        if (value < 0 || value > 100) {
            console.log("Invalid score: " + value);
        } else {
            this._score = value;
        }
    }

    get grade(): string {
        if (this._score >= 90) {
            return "A";
        } else if (this._score >= 75) {
            return "B";
        } else if (this._score >= 50) {
            return "C";
        } else {
            return "F";
        }
    }
}

console.log("Task 4");
const result1 = new Result();

result1.score = 120;
result1.score = 82;

console.log("Grade: " + result1.grade);
console.log();


//task 5: Static members
class IdGenerator {
    static nextId = 1;

    static generate(): string {
        return "EMP-" + this.nextId++;
    }
}

console.log("Task 5");
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log();


//task 6: Inheritance with extends and super
class Employee {
    constructor(public name: string, public salary: number) {}

    describe(): string {
        return this.name + " earns ₹" + this.salary;
    }
}

class Manager extends Employee {
    constructor(name: string, salary: number, public teamSize: number) {
        super(name, salary);
    }

    override describe(): string {
        return super.describe() + " and manages " + this.teamSize + " people";
    }
}

console.log("Task 6");
const employee1 = new Employee("Ravi", 40000);
const manager1 = new Manager("Meera", 90000, 5);

console.log(employee1.describe());
console.log(manager1.describe());
console.log();


//task 7: Abstract classes
abstract class Vehicle {
    constructor(public name: string) {}

    abstract wheels(): number;

    info(): string {
        return this.name + " has " + this.wheels() + " wheels";
    }
}

class Car extends Vehicle {
    wheels(): number {
        return 4;
    }
}

class Bike extends Vehicle {
    wheels(): number {
        return 2;
    }
}

console.log("Task 7");
const vehicles: Vehicle[] = [
    new Car("Swift"),
    new Bike("Pulsar")
];

for (const vehicle of vehicles) {
    console.log(vehicle.info());
}

// this should produce a TypeScript error
// const testVehicle = new Vehicle("Test");

console.log();


//task 8: Implementing an interface
interface Payable {
    pay(amount: number): string;
}

class UpiPayment implements Payable {
    constructor(public upiId: string) {}

    pay(amount: number): string {
        return "Paid ₹" + amount + " using UPI (" + this.upiId + ")";
    }
}

class CardPayment implements Payable {
    constructor(public lastFourDigits: string) {}

    pay(amount: number): string {
        return "Paid ₹" + amount + " using card ending " + this.lastFourDigits;
    }
}

console.log("Task 8");

const payments: Payable[] = [
    new UpiPayment("asha@okbank"),
    new CardPayment("4321")
];

for (const payment of payments) {
    console.log(payment.pay(500));
}

console.log();


//Think about it:
// An abstract class can contain implemented methods and abstract methods.
// A class can extend only one class.
// An interface defines a structure that a class must follow.
// A class can implement multiple interfaces.
