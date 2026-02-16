// Functions - {......}
// Function = set or block of code which can reuse multiple time

// function functionName (parameter/argument) { //  your code }

// function declaration - Argument, return
// function expression

function name1 (arg1 , arg2) {                 // arg1 and arg2 are arguments

    
    console.log(arg1 , arg2 );
    return arg1 + arg2 ;

}

name1(10 , 20) ;     // 10, 20 are parameters
const add = name1(1, 2)
console.log(add);

/* types of function in TS

 1. Named Function - Function Declaration - When you define a function using the function keyword along with the 
    name of a function is known as the Function Declaration.

 2. Anonymous function (Unnamed Function) - Function Expression 
    // a. Anonymous Function
    // b. Arrow Function  (=>) 

 3. Constructor Function 
 4. IIFE (Immediately Invoked Function Expression)   
 5. Factory Function = function which return object , will learn at the time of object

*/

console.log("*************Named Function********************");

//1. Named Function - Function Declaration
//syntax:-
/* 

function functionName (arguments) {
   Block of code
 return value ;

}

functionName(parameter) - to call non returning function

const result = functionName(parameter) - to call returning function

*/

// parameterized function and non returning

function add1 ( a ,b ) {
   console.log( a + b);
}

add1(5 , 15)
add1 (50 , 50)
add1 ("50" , "50")

// parameterized function and returning

function greet(name){
   return "Hello " + name
}

const resultGreet = greet("Rahul")
console.log(resultGreet);

function greeting(){
   console.log("Welcome to JavaScript");
}

greeting()

console.log("***************Anonymous function***********************");

// 2. Anonymous function(unnamed function) - Function expression

// i. Anonymous function
 /*
 syntax :-

 const variableName = function(arguments) {
    Block of code
    return value ;
 }

 variableName(parameters)    // to call non returning function

 const result = variableName(parameters)   //to call returning function

 */

const fun = function(a,b,c) {
   console.log(a+b+c);
}

fun(10,20,30)

const fun1 = function(a,b,c) {
   return a+b+c;
}

let resultFun1 = fun1(10,20,30)
console.log(resultFun1);

// call back function = calling a function inside a another function

function name2(fun){
   return fun(11 , 11 , 11)
}

const callBackFun = name2(fun)
//console.log(callBackFun);         // undefined

// ii. Arrow Function = (=>) = shortening the code -  when you have single line inside the function
/*
 syntax :-

 const variableName = (arguments) => {
   code to be executed
 } 
 

 variableName(parameters)    // to call function

*/

const multiFun = (a , b) => a*b 
const resultmultiFun = multiFun(5 , 10)
console.log(resultmultiFun);

let power = (a) => console.log(a**2);
power(5)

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
   console.log(a/b);
})
(10,5);
//(20,5)   -  will not work because imediate calling of function only work in IIFE

(function(name){
   console.log("This is the IIFE of" , name);
})
("JS")

console.log("************** Function Overloading ********************");

// Function Overloading - Javascript does not support function overloading like other languages.
// However you can achieve similar results by

// Define the same function having the same name but different parameters is known as function overloading.

function add3(a,b){
  console.log(a+b);
}

function add3(a,b,c){
   console.log(a+b+c);
}

add3(5,15)
add3(5,15,5)

// Default Parameter & Optional Parameter

// Default Parameter

function add4(a,b){
   console.log(a+b);
}
 
function add4(a=2,b=2,c=2){
   console.log(a+b+c);
}
 
add4(10,20,30)
add4(10,20)
add4()

// Optional Parameter = Javascript did not support optional parameter

function add5(a,b,c){
   if(c!=undefined){
      console.log(a+b+c);
   }
   
   else{
      console.log(a+b);
   }
   
}
 
add5(11,22)
add5(11,22,33)

console.log("***************Function Constructor ***********************");

// 3. Function Constructor 
/*
syntax = 
const obj = new Function('arg1' , 'arg2' , 'return arg1 + arg2')

*/

const obj = new Function ( 'a' , 'b' , 'return a + b ' )
const result = obj(5,5)
console.log(result);

const resultName = obj("Mahendra " , "Dube")
console.log(resultName);

const fullName = new Function('a' , 'b' , 'return a + b')
const resultName1 = fullName("Mahendra " , "Dube")
console.log(resultName1);
