// How to define a class with properties and methods in JavaScript?
// A class declared with name which acts as its identifier. we can use the name to create new objects using the keyword new

class Car{
    constructor(name,modal){
        this.name = name;
        this.modal = modal;
    }
    start(){
        console.log(`name of the car : ${this.name} and modal ${this.modal}`)
    }
}

obj1 = new Car("bmw",5123);
obj1.start()