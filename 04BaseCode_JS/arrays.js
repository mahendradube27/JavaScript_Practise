// i = [0:10, 1:20, 2:30....] store in key value pair
// i[index] // i[0]=10..... index start with 0

// 2 ways to declare array
// i. using array literal
// ii. array constructor - new keyword

console.log("************Array Literal***********************");

// 1. using array literal - []
/*
syntax : 

In JS
let arrayName = [value1, value2 , value3....]

In TS
let arrayName : dataType[](optional) = [value1, value2 , value3....]

*/

let arr = [10 , 20 ,30 , "TS" , true , null , undefined]
console.log(arr[0]);
console.log(arr[3]);
console.log(arr[10]);

console.log(Array.isArray(arr));

let arrLength = arr.length
console.log("Length = " , arrLength);

console.log("************Array Constructor***********************");

// 2. using array constructor - new keyword
/*
syntax : 

let arrayName = new Array(value1, value2 , value3...)

*/

let arr1 = new Array(25 , 50 , "Mahendra" , false)
console.log(arr1);
console.log(Array.isArray(arr1));


console.log("************ Traditional For Loop On Array***********************");

let array = [10, 20 ,44 ,55 , "Rohit" , "Virat" , false]
// for Loop - 

for(let i = 0 ; i < array.length ;i++ ){

console.log(array[i]);

}

console.log("************For of Loop On Array***********************");

// For of Loop

/* 
syntax :-
for(const variable of arrayName){
       // code to be execuated
}

   variable = will get the value from a array one by one

*/

for(const ele of array) {
    console.log(ele);
}

// console.log("************For In Loop On Array***********************");

// for(let ele1 in array) {
//     console.log(ele1);
// }



