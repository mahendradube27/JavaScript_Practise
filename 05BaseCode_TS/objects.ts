// objects - Objects are collections of key-value pair inside {}. {key : value}

// className obj = new className(Parameter) - An object in Java

//1. Literal Object - JS/TS
//2. Inline type Object - TS
//3. Using type aliases - TS
//4. Interface - TS
//5. Using Class -JS/TS
//6. Constructor Function - JS/TS
//7. Factory Function - JS/TS - A function which return an object is known as factory function



// 1. Using optional parameter
// 2. readonly property

console.log("*****************Literal Object***********************");
//1. Literal Object - JS/TS
// syntax:
// let obj : {datatype} = {key : value , function : Function}

let person = {
    name: "Javascript",
    age: 15,
    city: "NY",
    isEmployed: true,

    //  personinfo : function (test){

    //       console.log(`This is function inside an object , ${test}`);

    //  }

    personinfo: function () {

        console.log(this.name, this.age, this.city, this.isEmployed);

    }

}

// 1.obj.key
// 2.obj.["key"]

console.log(person.name);
console.log(person["age"]);

// 3. for in loop    

//  for (let key in person) {

//     console.log(key);
//    console.log(person[key]);

//  }

person.personinfo()
//person.personinfo("Example")
//person["personinfo"]
//console.log(person["personinfo"]());

console.log("******************** Inline type Object****************************");

//2. Inline type Object
// syntax:
// let obj : {key : datatype} = {key : value}


let person1: { name: string, age: number, city: string, isEmployee: boolean, /*greet : (name : string)=> void*/ } = {

    name: "TS",
    age: 20,
    city: "LA",
    isEmployee: false,

}

person1.name = "Typescript"

console.log(person1.name);

for (let key1 in person1) {
    console.log(person1[key1]);
}

// 3. Type aliases
// syntax :
// type variableName = {key:value}

type human = {
    name: string, age: number, city: string
}

let person2: human = { name: "Rahul", age: 26, city: "Delhi" }
let person3: human = { name: "Shami", age: 36, city: "Kolkata" }


// 4. Interface
// syntax:
// interface interfaceName {key : value}

interface human1 {
    name: string, age: number, city: string, salary: number
}

interface Employee extends human1 { role: string }

let person4: human1 = { name: "Rahul", age: 26, city: "Delhi", salary: 25000 }

let person5: Employee = { name: "Rahul", age: 26, city: "Delhi", salary: 25000, role: "SDET" }

// 6. Constructor function
/*syntax : 
// function constructorFunctionName (parameter1 : type , parameter2: type) {     

this.parameter1 = parameter1
this.parameter2 = parameter2

}


const obj = new constructorFunctionName (param1 , param2)
obj.parameter1
obj.parameter2

*/

function Car(make, model, year) {

    this.make1 = make
    this.model1 = model
    this.year1 = year

    this.carInfo = function () {
        console.log("Make: " + this.make1, " , Model : " + this.model1, " , Year: " + this.year1);
    }
}

const car = new Car("BMW", "17", 2024)
console.log(car.make1);
console.log(car.model1);
console.log(car.year1);

car.carInfo()
//console.log(car);

// 7. Factory function
// syntax: 
/*

function functionName(arg){
  // code...
  return object
}

const obj = functionName(param)

*/

function PersonInfo(name, age, city) {

    //code...
    return {
        name1: name,
        age1: age,
        city1: city
    }
}

const pinfo = PersonInfo("John", 24, "NY")
console.log(pinfo.name1);