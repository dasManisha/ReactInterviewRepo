//How to implement class inheritance in javaScript?

class Car {
    constructor(name, modal) {
        this.name = name;
        this.modal = modal;
    }

    start() {
        console.log(this.name);
    }
}

class Childcr extends Car {
    constructor(name, modal) {
        super(name, modal); // Call the parent constructor
    }

    start() {
        super.start(); // Call the parent method
    }
}

// Create instances
const obj2 = new Car("manis", "123e");
const obj1 = new Childcr("tesla", "Y456");

// Call the method
obj1.start();  // Output: "tesla"
