// Function = set or block of code which can reuse multiple time

// function functionName (parameter/argument) { //  your code }

// function declaration - Argument, return
// function expression

/* types of function in TS

 1. Named Function (function declaration)
 2. Anonymous function (Function expression)
    // 1. Anonymous function
    // 2. Arrow function   

 3. Constructor Function
 4. IIFE (Immediately Invoked Function Expression)   
 5. Factory Function = function which return object , will learn at the time of object

*/

console.log("*************Named Function********************");
// 1. Named Function - function declaration
/*
syntax : - 

function functionName(param1 : datatype , param2 : datatype) : return datatype {
    // codes to execute
}

functionName (param1 , param2)      // to call function

*/

function add (a : string ,b : string) : string {
   return a + b ;
}

const Name  = add("Mahendra" , " Dube")
console.log(Name);

function add1 (a  ,b ) {
   return a + b ;
}

//add1 (10,40)
const add1Result  = add1(20 , 10)
console.log(add1Result)



console.log("***************Anonymous function***********************");
// 2. Anonymous function(unnamed function) - Function expression

// i. Anonymous function
 /*
 syntax :-

 const variable = function(parameters) : returntype {
      //code
 }

 variable(parameters)    // to call function

 */

let multiply = function ( a : number, b : number) : number {
   return a * b ;
}

console.log(multiply(10 , 5));

let fullName = function ( a , b) {
   return a + b ;
}

console.log(fullName("Mahendra", " Dube"));

// ii. Arrow Function 
/*
 syntax :-

 const variable = (parameters) :  returntype => {
      //code
 }

 variable(parameters)    // to call function

 */
let divide = (a:number ,b:number) : number => a/b
console.log(divide (10 ,5));

let power = a => {
   console.log(a**2);    // this keyword will not applicable when try to use from parent class
} 
   power(10)

console.log("***************Function Constructor ***********************");

// 3. Function Constructor 
/*
syntax = 
const obj = new Function('arg1' , 'arg2' , 'return arg1 + arg2')

*/

const obj = new Function ( 'a' , 'b' , 'return a + b ' )
const result = obj(5,5)
console.log(result);

console.log("***************IIFE (Immediately Invoked Function Expression) ***********************");

// 4. IIFE (Immediately Invoked Function Expression) 
/*
syntax = 
(function(parameters){

 //code

})

();

*/

(function(a,b){

console.log(a + b );


})
( 5 , 4);



console.log("***********Optional Parameter***************");
// Optional Parameter & Default Parameter

//  function add2 (a,b,c){
//     console.log(a+b+c);
// }

//  add2(10,20)


//  Optional Parameter

function add3 (a,b,c?){
   console.log(a+b);
   console.log(a+c);
   console.log(c);
}

add3(10,4,5)
add3(10,20)



function add4 (name:string , age? : number){
   if(age !== undefined){
   console.log("Name is :" , name , "age is :" , age);
   }

   else {
      console.log("Name is :" , name);
   }
}

add4("Mahendra")
add4("John" , 30)

console.log("************************Default Parameter***************")

function add5 (name:string , age : number = 20){
   
   console.log("Name is :" , name , "age is :" , age);
   
}

add5("Mahi" , 40)
add5("Mahendra")

console.log("************Function Overloading*****************");
// Function Overloading :- Name of function will same but parameter are different
// one way is Optional Parameter
// 2nd is below

function hello(name : string) : string ;

function hello (name:string , age : number) : string;

function hello (name:string , age? : number) {
   if(age !== undefined){
   
      return ("Name is : " + name + " and age is : " + age)

   }

   return ("Name is : " + name)
   
}

console.log(hello("Rahul"));
console.log(hello("Rahul" , 20));