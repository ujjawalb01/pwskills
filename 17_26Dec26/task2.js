
// ==========================================
// TASK 1: Vehicle and Car Classes
// ==========================================

class Vehicle {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
}

class Car extends Vehicle {
    #ratePerDay;

    constructor(brand, model, carId, ratePerDay) {
        super(brand, model);

        this.carId = carId;
        this.#ratePerDay = ratePerDay;
    }

    calculateRent(days) {
        if (days <= 0) {
            console.log("Invalid number of days");
            return 0;
        }

        return this.#ratePerDay * days;
    }

    displayDetails(days) {
        console.log(`Car ID: ${this.carId}`);
        console.log(`Vehicle: ${this.brand} ${this.model}`);
        console.log(`Rate per day: Rs. ${this.#ratePerDay}`);
        console.log(`Rent for ${days} days: Rs. ${this.calculateRent(days)}`);
        console.log("-------------------------");
    }

    // TASK 3: Getters and Setters

    getRate() {
        return this.#ratePerDay;
    }

    setRate(amount) {
        if (amount > 0) {
            this.#ratePerDay = amount;
        } else {
            console.log("Rate must be greater than 0");
        }
    }
}

// Creating two car objects

const car1 = new Car("Toyota", "Innova", "C101", 2500);
const car2 = new Car("Honda", "City", "C102", 1800);

car1.displayDetails(3);
car2.displayDetails(5);


// ==========================================
// TASK 2: Bike Class
// ==========================================

class Bike extends Vehicle {
    constructor(brand, model, bikeId, ratePerDay) {
        super(brand, model);

        this.bikeId = bikeId;
        this.ratePerDay = ratePerDay;
    }

    calculateRent(days) {
        if (days <= 0) {
            console.log("Invalid number of days");
            return 0;
        }

        let rent = this.ratePerDay * days;

        // 10% discount for rentals longer than 7 days
        if (days > 7) {
            rent = rent - (rent * 0.10);
        }

        return rent;
    }

    displayDetails(days) {
        console.log(`Bike ID: ${this.bikeId}`);
        console.log(`Vehicle: ${this.brand} ${this.model}`);
        console.log(`Rate per day: Rs. ${this.ratePerDay}`);
        console.log(`Rent for ${days} days: Rs. ${this.calculateRent(days)}`);
        console.log("-------------------------");
    }
}

const bike1 = new Bike("Royal Enfield", "Classic 350", "B101", 800);

bike1.displayDetails(10);


// ==========================================
// TASK 3: Access Modifiers
// ==========================================

// Public properties can be accessed outside the class.

console.log("Car Brand:", car1.brand);
console.log("Car Model:", car1.model);

// Private property access using getter

console.log("Car Rate:", car1.getRate());

// Updating private property using setter

car1.setRate(3000);

console.log("Updated Rate:", car1.getRate());

// Direct access to private property

console.log("Direct Rate Access:", car1.ratePerDay);
// Output: undefined

// car1.#ratePerDay;
// This causes SyntaxError because private fields
// cannot be accessed outside their class.


// ==========================================
// TASK 4: ElectricCar Class
// ==========================================

class ElectricCar extends Car {
    constructor(brand, model, carId, ratePerDay, batteryCapacity) {
        super(brand, model, carId, ratePerDay);

        this.batteryCapacity = batteryCapacity;
    }

    showBattery() {
        console.log(`Battery Capacity: ${this.batteryCapacity} kWh`);
    }
}

const electricCar1 = new ElectricCar(
    "Tata",
    "Nexon EV",
    "EV101",
    2000,
    40
);

console.log("Electric Car Rent:", electricCar1.calculateRent(2));
electricCar1.showBattery();


// ==========================================
// TASK 5: Input Validation
// ==========================================

// Validation is already added inside both
// Car.calculateRent() and Bike.calculateRent().

console.log("Invalid Car Rent:", car1.calculateRent(0));
console.log("Invalid Bike Rent:", bike1.calculateRent(-2));


// ==========================================
// TASK 6: Compare the Rent
// ==========================================

const car1Rent = car1.calculateRent(3);
const car2Rent = car2.calculateRent(5);
const bikeRent = bike1.calculateRent(10);

let highestRent = car1Rent;
let highestVehicle = "Toyota Innova";

if (car2Rent > highestRent) {
    highestRent = car2Rent;
    highestVehicle = "Honda City";
}

if (bikeRent > highestRent) {
    highestRent = bikeRent;
    highestVehicle = "Royal Enfield Classic 350";
}

console.log("Highest Rental Vehicle:", highestVehicle);
console.log("Highest Rent: Rs.", highestRent);
