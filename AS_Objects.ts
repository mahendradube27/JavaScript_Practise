
console.log("***********Literal Object**********")

const Person = {

    name: "Mahendra",
    age: 27,
    company: "Infy",
    hasProject: true,
    info: function greet() {
        return `${this.name} ${this.age} ${this.company} ${this.hasProject} `
    }

}

console.log(Person.name)
Person.age = 26
console.log(Person.age)
console.log(Person.info())

console.log("***********Inline Object**********")

const Person2: { name: string, age: number, readonly mobile: number, gender?: string, greet1(): string } = {
    name: "Rahul",
    age: 25,
    mobile: 123456,
    gender: "Male",
    //city : "Pune"

    greet1: function () {
        return `${this.name} ${this.age} ${this.mobile} ${this.gender} `
    }

}

//Person2.mobile = 45667
console.log(Person2.mobile)
console.log(Person2.greet1())

console.log("***********Type Aliases Object**********")

type Person3 = { name: string, age: number, readonly mobile: number, hasJob?: boolean, welcome(): string }

let p1: Person3 = {
    name: "Ram", age: 20, mobile: 757587, hasJob: true, welcome: function () {
        return `${this.name} ${this.age} ${this.mobile} ${this.hasJob} `
    }
}

console.log(p1.welcome())

let p2: Person3 = {
    name: "Shyam", age: 30, mobile: 131414, welcome: function () {
        return `${this.name} ${this.age} ${this.mobile}`
    }
}

console.log(p2.welcome())

console.log("***********Interface Object**********")

interface Animal {
    name: string,
    speak(): string
}

interface Animal {
    canWalk: boolean
}

let dog: Animal = {

    name: "Dog",
    speak() {
        return `Dog can Bark`
    },
    canWalk: true
}

console.log(dog.name)
console.log(dog.canWalk)
console.log(dog.speak())

let cat: Animal = {

    name: "Cat",
    speak() {
        return `Cat can Meow`
    },
    canWalk: true
}

console.log(cat.name)
console.log(cat.canWalk)
console.log(cat.speak())

interface Shark extends Animal {
    canSwim: boolean
}

let s: Shark = {
    name: "Shark",
    speak() {
        return `Not Sure`
    },
    canWalk: false,
    canSwim: true
}

console.log(s.name)
console.log(s.canWalk)
console.log(s.speak())
console.log(s.canSwim)

interface Shape {
    area(): number
}

class Circle implements Shape {

    radius: number
    constructor(radius: number) {
        this.radius = radius
    }

    area(): number {
        return Math.PI * this.radius * this.radius
    }
}

let r = new Circle(10)
console.log(r.area())

console.log("***********Constructor Function**********")

function SayHello(name : string , age : number){
    this.name = name
    this.age = age
    this.greetings = function (){
        return `Hi ${this.name } ,  of age ${this.age}`
    }

}

let CF = new SayHello("Rampal" , 52)
console.log(CF.greetings())

let CF1 = new SayHello("Akshay" , 42)
console.log(CF1.greetings())

console.log("***********Factory Function**********")

function createPerson(name : string ,  age : number){
    return {
        name , 
        age , 
        SayHello() {
            console.log(`Hellow ${this.name} of ${this.age}`)
        }
    }
}

let f1 = createPerson ("Gam" , 11)
f1.SayHello()

let f2 = createPerson ("Tam" , 21)
f2.SayHello()