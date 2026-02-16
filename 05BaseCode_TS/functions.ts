
// Named Function

function add2(a : number, b : number) : number{
    return a + b
}

console.log(add2(5 , 6))

// unnamed

let name2 = function(a : string, b : string) : string {
    return `${a} ${b}`
}

console.log(name2('Mahendra' , 'Dube'))

// arrow

let fullname2 = (a : string , b : string) : string => {
    return `${a} ${b}`
}

console.log(fullname2('Mahendra' , 'Dube'))

// function constructor

let multiply2 = new Function ("a" , "b" ,  "return a*b" );
console.log(multiply2(5,5));

//IIFE

console.log((function(a : number ,b : number) : number{
    return a/b 
})
(10 , 5));

// Default and Optional Parameter

function greetings(name : string , age? : number):string{
    if(age!==undefined){
        return `I am ${name} and my age is ${age}`
    }
    else {
        return `I am ${name}`
    }
}

console.log(greetings('Mahendra' , 26))
console.log(greetings('Mahendra'))

function greetings2(name : string , age : number = 20 ):string{
        return `I am ${name} and my age is ${age}`
}

console.log(greetings2('Mahendra' , 27))
console.log(greetings2('Mahendra'))


// Function Overloading

function hello2(name: string):string;
function hello2(name : string , age:number):string;

function hello2(name : string , age?:number):string {
      if(age!==undefined){
        return `I am ${name} and my age is ${age}`
    }
    else {
        return `I am ${name}`
    }
}

console.log(hello2('Rahul' , 17))
console.log(hello2('Ram'))


