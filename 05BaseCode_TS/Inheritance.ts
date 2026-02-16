// Inheritance - This is the process in which one class access the properties and methods of the other class.

// Method overriding = A method in a superclass can be overridden by method with same name, return type and parameter list in subclass

// Inheritance = 2 different classes - Parent class and child class(extend parent)

class Bike {

  name
  color
  model

  constructor(name, color, model) {
    this.name = name
    this.color = color
    this.model = model
  }

  start() {
    console.log("Bike Started");
  }

  displayInformation() {
    console.log(`Name: ${this.name}, Color: ${this.color} , Model: ${this.model} `);
  }

  stop() {
    console.log("Bike Stopped");
  }

}



class Audi extends Bike {
  year

  constructor(name, color, model, year) {
    super(name, color, model)
    this.year = year
  }

  yom() {
    console.log(`Year of Manufacturing : ${this.year}`);
  }

  start() {
    console.log("Audi Started.");
  }


}

console.log("************************************************");

let audi = new Audi("Audi", "Black", "Q7", 2024)
console.log(audi.name);
console.log(audi.color);
console.log(audi.model);
console.log(audi.year);


audi.start()
audi.displayInformation()
audi.stop()

audi.yom()

class Maruthi extends Bike {
  year

  constructor(name, color, model, year) {
    super(name, color, model)
    this.year = year
  }

  yom() {
    console.log(`Year of Manufacturing : ${this.year}`);
  }

  stop() {
    console.log("Maruthi Stopped.");
  }


}

console.log("************************************************");

let maruthi = new Maruthi("Maruthi", "White", "800", 2007)
console.log(maruthi.name);
console.log(maruthi.color);
console.log(maruthi.model);
console.log(maruthi.year);


maruthi.start()
maruthi.displayInformation()
maruthi.stop()

maruthi.yom()

console.log("************************************************");

let car1: Bike = new Audi("Car", "Snow", "MD", 2009)
car1.displayInformation()
car1.start()


