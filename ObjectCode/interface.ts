
//“Interfaces define object structures, support extension, declaration merging, and are commonly used with classes.”

interface inter {
    name : string,
    greet : () => string
}

interface hii extends inter {age : number}

let m1 : inter = {
    name : 'Mahendra',
    greet : function(){
        return `Hi ${this.name}`
    }
}

let m2 : hii = {
    name : 'Mahendra',
    age : 26 ,
    greet : function(){
        return `Hi ${this.name} , age ${this.age}`
    }
}

console.log(m1.greet())
console.log(m2.greet())

// Optional 
interface Inter2 {
  id: number;
  name: string;
  department?: string;
}

const Emp: Inter2 = {
  id: 1,
  name: "Mahendra"
};

//RreadOnly

interface Config1 {
  readonly apiUrl: string;
}

const config1: Config1 = {
  apiUrl: "https://api.test.com"
};

// config1.apiUrl = "new-url"; ❌ Error

// Function Signature

interface Add {
    (a : number , b:number) : number
}
const add : Add = (x ,y) => x + y
console.log(add(5 , 5))

//Nested Interface

interface Address1 {
  city: string;
  pincode: number;
}

interface User1 {
  name: string;
  address: Address1;
}

const user: User1 = {
  name: "Mahendra",
  address: {
    city: "Pune",
    pincode: 411001
  }
};

console.log(user.address.pincode)

//Declaration Merging

interface A {
  name: string;
}

interface A {
  age: number;
}

let n1 : A = {
    name : 'Amol',
    age : 34
}


//Interface with classes 

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string) {
    console.log(message);
  }
}

let a = new ConsoleLogger()
a.log("Message for  Interface with Classes")