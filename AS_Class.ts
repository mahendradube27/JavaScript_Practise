class Person {

  name: string
  age: number
  static company = "Infy"
  private salary : number 
  protected id : number
  constructor(name: string, age: number , salary : number , id : number) {

    this.name = name
    this.age = age
    this.salary = salary
    this.id = id;
  }
  greet(): string {
    return (`Name is ${this.name} and age is ${this.age}`)

  }

  static companyName(): string {
    return (`${this.company}`)
  }

  private salaryStructure () : number{
    return this.salary
  }

  getSalary() : number {
    return this.salaryStructure () 
  }

  protected myID() : number {
    return this.id
  }

  getID() : number {
    return this.myID() 
  }

}

class Person2 extends Person {

  address: string 
  static mobile: number = 123456

  constructor(name: string, age: number, salary : number , id: number , address: string) {
    super(name, age , salary , id)
    this.address = address
  }

  greet(): string {
    return `Name is ${this.name} , age is ${this.age} and address is ${this.address}`
  }

  static mob() : string {
    return `${this.mobile}`
  }

  getID(): string {
    return `My ID is : - ${this.myID()}`
  }

}

let obj = new Person("Mahendra", 26 , 6.5 , 11)
console.log(obj.greet())
console.log(Person.companyName())
console.log(obj.getSalary())
console.log(obj.getID())

let obj2 = new Person2("Mahi" , 27 , 7.5 , 12 , "Pune")
console.log(obj2.greet())
console.log(Person2.mob())
console.log(Person2.companyName())
console.log(obj2.getSalary())
console.log(obj2.getID())

