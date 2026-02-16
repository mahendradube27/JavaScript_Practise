
// Array

let i = [10,20,30] ; // start with 0
// i = [0:10, 1:20, 2:30....] store in key value pair
// i[index] // i[0]=10

// 2 ways to declare array
// i. using array literal
// ii. array constructor - new keyword

// 1. using array literal - []
/*
syntax : 
In TS
let arrayName : dataType[](optional) = [value1, value2 , value3....]

In JS
let arrayName = [value1, value2 , value3....]

*/

let array : (number | string | boolean)[]= [10 ,20,30 , "TS" , true]

array = [34, 35 , 36]
console.log(array);

let array0 : number [] = []
console.log(array0);

array0[0] = 1
array0[1] = 2
array0[2] = 3

console.log(array0);

console.log(array0[1]);

let array1 = ["TS" ,"JS" , 50, 30 , "Orange" , "Blue" , true , 40] // 0-7

console.log(array1[0]);
console.log(array1[1]);
console.log(array1[2]);

// length of array - return total no. of array
// syntax = arrayName.length

console.log("Length Of an Array = " ,array1.length);

console.log("************For Loop On Array***********************");

// for Loop - 

for(let i = 0 ; i < array1.length ;i++ ){

console.log(array1[i]);

}

console.log("************For of Loop On Array***********************");

// For of Loop

/* 
syntax :-
for(const variable of arrayName){
       // code
}

*/

for(let ele of array1) {
    console.log(ele);
}

console.log("************For In Loop On Array***********************");

for(let ele1 in array1) {
    console.log(array1[ele1]);
}



console.log("************Array Constructor***********************");

// 2. using array constructor - new keyword
/*
syntax : 

let arrayName = new Array<dataType>(value1, value2 , value3...)

*/

let array2 = new Array<any>("HTML" , 23,557,true)

for(let i = 0 ; i < array2.length ;i++ ){

console.log(array2[i]);

}

// Tuple = to control number of element in Array
let myTuple : [string , number , boolean] ;
myTuple = ["Ramesh" , 20 , true ]