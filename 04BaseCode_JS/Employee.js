
// class - ES6 (ECMA Script 6) - class is blueprint for creating a object

/*
syntax :- 

class ClassName {

  // properties

  name,
  age,
  static companyName = "Techcrop"    // static property

  // Diff bet static & non static is that static property can be accessed without creating an instance of the class

  // Constructor = A special method which is used to initiliaze the properties of the class

  // ClassName (name , age) {   } .... In Java
  // constructor (name , age) {   } .... In JS

  constructor (name , age){
     this.name = name
     this.age = age



  }

  method1(){
    console.log(this.name , this.age)
  }

  staic method2(){
     console.log("Company Name : " , className.companyName)
  }

}

 className obj = new className () .... in Java

 const obj = new ClassName() .... in JS/TS
*/


class Employee {

  name
  age
  static companyName = "TechCrop"

  constructor(name1, age1) {
    this.name = name1
    this.age = age1
  }

  employeeDetails() {
    console.log(this.name, this.age);
  }

  static companyDetails() {
    console.log("Company name is : ", Employee.companyName);
  }

}

let employee = new Employee("Rahul", 30)
console.log(employee.name);
console.log(employee.age);
//console.log(employee.companyName);  // static variable output will be undefined, cant access static member using object
console.log(Employee.companyName);   // Accessing static property without creating an instance, can access static member using class directly
employee.employeeDetails();
Employee.companyDetails();

console.log("******************************************");

let employee1 = new Employee("John", 26)
console.log(employee1.name);
console.log(employee1.age);
//console.log(employee1.companyName);
console.log(Employee.companyName);
employee1.employeeDetails();
Employee.companyDetails();