
// Deep Clone
/*
Deep Copy = 

Creates a completely independent clone. 
It recursively copies everything. Changing the copy never affects the original.

*/
const original = {
    name : 'Alice',
    details : {
        age : 25,
        city : 'Paris'
    },
    hobbies : ['reading' , 'coding']
}

// Deep Clone structuredClone

const clone = structuredClone(original)

console.log(clone.details.city)

clone.details.city = 'london'

console.log(clone.details.city)

console.log(original.details.city)

// Deep clone JSON.parse(JSON.stringify())

const original1 = {
  name: "Bob",
  details: { age: 30 }
};

const clone1 = JSON.parse(JSON.stringify(original1))

clone1.details.age = 99;

console.log(original1.details.age); // Output: 30
console.log(clone1.details.age);    // Output: 99

/*
Shallow Copy = 

Copies the object structure, but shares references for nested objects (children).
If you change a nested object in the copy, the original changes too.

*/

// Spread Operator 

const original2 = {
    name : 'Rahul',
    details : {
        age : 55,
        city: 'Delhi'
    }
}

const Shallow1 = {...original2}

console.log(original2.name)
console.log(Shallow1.name)

// // 1. Changing a top-level property is safe
Shallow1.name = 'Amol'

console.log(original2.name)
console.log(Shallow1.name)

console.log(original2.details.age)
console.log(Shallow1.details.age)

// 2. BUT changing a nested property affects BOTH!
Shallow1.details.age = 65

console.log(original2.details.age)
console.log(Shallow1.details.age)


// Object.assign()

const customer = { 
  name: "John", 
  details: { age: 30 } // Nested object
};

const shollow2 = Object.assign({} , customer)

// Changing nested data affects BOTH
shollow2.details.age = 50; 

console.log(customer.details.age); // 50 (Original is changed!)