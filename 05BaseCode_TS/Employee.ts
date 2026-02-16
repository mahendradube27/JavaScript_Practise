// jar ==> packages ==> classes ==> methods
// class - ES6(ECMA SCRIPT 6 - 2015)

// Syntax :-
/*

class ClassName {
      
//Properties
key1
key2

constructor(key1 : type , key2 : type){
  this.key1 = key1
  this.key2 = key2
}

info() : returntype {

}

static info1(){

}

}

let/const obj = new ClassName(parameter)


*/

class Employee {
  // properties
  empId : number
  empName : string
  private empAge : number
  empSalary : number
  static cname = "ABCD"
     
  //constructor
  constructor(empId : number , empName : string , empAge : number , empSalary : number){
     this.empId = empId
     this.empAge  = empAge
     this.empName = empName
     this.empSalary = empSalary
  }

  employeeInformation() : void {
    console.log("Employee ID: " , this.empId);
    console.log("Employee Name: " , this.empName);
    console.log("Employee Age: ", this.empAge);
    console.log("Employee Salary: ", this.empSalary);
  }

  static greetings(){
    console.log(`Welcome to ${Employee.cname} company`);
  }


}

const emp = new Employee(1 , "John" , 30 , 1000)

console.log(emp.empId);
console.log(Employee.cname);
console.log(emp.empSalary);
console.log(emp.empName);

emp.employeeInformation()
Employee.greetings()