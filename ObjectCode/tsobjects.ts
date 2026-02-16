
// Inline Object

let human : {name : string , age : number , city : string , greet : ()=> string} =

{

    name : 'Mahendra',
    age : 26,
    city : 'Pune',
    greet : function (){
        return `Hi My Name is ${this.name} age ${this.age} from ${this.city}`
    }

}

console.log(human.name)
console.log(human.age)
console.log(human.city)
console.log(human.greet())

for(let key in human){
   if(typeof human[key] === 'function'){
     console.log(human[key]())
   }
   else {
     console.log(human[key])
   }
}

console.log("*************************************")

// Constructor Function

function human11(name: string , age : number , city : string){
    this.name = name
    this.age = age
    this.city = city
    this.greet = function(){
        return `Hi My Name is ${this.name} age ${this.age} from ${this.city}`
    }
}

let person11 = new human11("Rahul" , 24 , 'Rahuri')
let person22 = new human11("Ram" , 35 , 'Ayodhya')

console.log(person11.name)
console.log(person22.name)

for(let key in person11){
    if(typeof person11[key] === 'function' ){
        console.log(person11[key]())
    }
    else {
        console.log(person11[key])
    }
}

for(let key in person22){
    if(typeof person22[key] === 'function' ){
        console.log(person22[key]())
    }
    else {
        console.log(person22[key])
    }
}

console.log("*************************************")

// Factory Function

function nameEmp1(name : string){
    return {
        name1 : name,
        greet : function(){
            return `My name is ${this.name1}`
        }
    }
}

let p11 = nameEmp1("Mahi")
let p21 = nameEmp1("Shree")

console.log(p11.name1)
console.log(p11.greet())

console.log(p21.name1)
console.log(p21.greet())

