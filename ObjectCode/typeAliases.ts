
type emp = {name : string , isConfirm : boolean , details : () => string}

let emp1 : emp = {
    name : 'Mahendra',
    isConfirm : true,
    details : function() {
        if(this.isConfirm){
            return `I am ${this.name} and I am confirmed`
        }

        else return `I am ${this.name} and am not confirmed`
    }
}

console.log(emp1.name)
console.log(emp1.details())

let emp2 : emp = {
    name : 'Rajesh',
    isConfirm : false,
    details : function() {
        if(this.isConfirm){
            return `I am ${this.name} and I am confirmed`
        }

        else return `I am ${this.name} and am not confirmed`
    }
}

console.log(emp2.name)
console.log(emp2.details())

// Opetional property
type Emp = {
  id: number;
  name: string;
  department?: string;
};

const emp: Emp= {
  id: 1,
  name: "Mahendra"
};

// readOnly property

type Config = {
  readonly apiUrl: string;
};

const config: Config = {
  apiUrl: "https://api.test.com"
};

//config.apiUrl = "new-url"; ❌ Error

// nested object

type Address = {
  city: string;
  pincode: number;
};

type User = {
  name: string;
  address: Address;
};

const user: User = {
  name: "Mahendra",
  address: {
    city: "Pune",
    pincode: 411001
  }
};

console.log(user.address.city)

//Union Types 

type Status = "active" | "inactive"

type User1 = {
  name: string;
  status1: Status;
};

const user1: User1 = {
  name: "Mahendra",
  status1: "active"
};

const user2: User1 = {
  name: "Mahendra",
  status1: "inactive"
};

console.log(user1.status1)
console.log(user2.status1)

let myTup : [string , number];
myTup =  ['Mahendra' , 26 , true] 

let  arr : (string | number | boolean) [] = ['Mahendra' , '26' , true  , null]

