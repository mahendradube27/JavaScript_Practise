// Method of an Array

let array = [45, 18, "Rohit", "Virat", false, 18]

// length() = Total no. of elemnts available in array

let arrLength = array.length
console.log("Length = ", arrLength);

console.log("***********Push Method******************");

// 1. push(ele1 , ele2....) = Adds the element at the end of an array
// syntax = arrayName.push(ele1, ele2...)
//Ex.

array.push("Sachin", 10)
console.log(array);

console.log("***********POP Method******************");

// 2. pop() - remove last element from array
//syntax :
// arrayName.pop()
//Ex.
array.pop();
//console.log(array.pop());    // return the remove value
console.log(array);

console.log("***********Unshift Method******************");

// 3. unshift(element....) - add element at the begining of array
//syntax :
// arrayName.unshift(e1,e2,e3...)
//EX.
array.unshift(7, "MS");
console.log(array);


console.log("***********Shift Method******************");

// 4. shift() - removes first element from array
//syntax :
// arrayName.shift()
//Ex.

array.shift();
//console.log(array.shift());    // return the remove value
console.log(array);


console.log("***********Splice Method******************");

// 5. splice(startIndex, numberOfElementToBeDelete, ele1 , ele2 ....) = used to add & delete element at same time
//syntax :-
//arrayName.splice(startIndex, numberOfElementToBeDelete, ele1 , ele2 ....)
// startIndex = The position where you want to add element
// numberOfElementToBeDelete = the nno of element you want to delete from the array at the startIndex
// ele1, ele2 .... = the element you want to add to the array at the startIndex

array.splice(3, 2, 10, 7,);
console.log(array);


console.log("***********Slice Method******************");

// 6. slice(startIndex , endIndex) - return the portion of an array
//syntax :-
//arrayName.slice(startIndex, endIndex)
//startIndex = the position where you want to start a slice
//endIndex(exclusive-optional) = the position where you want to end a slice


let arraySlice = array.slice(2, 4)
let arraySlice1 = array.slice(2)
let arraySlice2 = array.slice()
let arraySlice3 = array.slice(-3, -1)

console.log(arraySlice);
console.log(arraySlice1);
console.log(arraySlice2);
console.log(arraySlice3);

// let arr : any[] = []
// arr = arr.concat(array4.slice(2))
// console.log(arr);

console.log("***********indexOf Method******************");

// 7. indexOf(element) - Return index of first occurences of an element from an array
//syntax :-
//arrayName.indexOf(element)

console.log(array.indexOf(45));

console.log("***********lastIndexOf Method******************");

// 8. lastIndexOf(element) - Return index of last occurences of an element from an array
//syntax :-
//arrayName.lastIndexOf(element)

console.log(array.lastIndexOf(18));

console.log("***********toString Method******************");

// 9 . toString()
//syntax :-
//arrayName.toString()

console.log(array.toString());

console.log("***********Concat Method******************");

// 10. concat()
//syntax :-
//arrayName.concat()

console.log(array.concat([1, 2, "KL"]));
console.log(array);



//forEach(fun) ,map(fun), filter(fun) , reduce(fun), some(fun), every(fun)

console.log("***********forEach Method******************");

// 11. forEach(function) = will not return anything
// syntax: - 
/*
arrayName.forEach(function(element, index, arrayName){
        ...code to execute...
})
*/

// element = The current element being processed in array.
// index(optional) = The index of the current element being process in the array
// arrayName(optional) = The array object itself , the array being proceed

let arr1 = [18, 45, 7, "VK", "RS", "MS"]

arr1.forEach(function (ele, index) {
    console.log(ele, index);
})

console.log("***********map Method******************");

// 12. map(fun)- Creates new array with the results of calling A function on every element of an array.
// return the array with exact same number of element whatever we have in original array.
// syntax: - 

/*

arrayName.map(function(element, index, arrayName)
{
      // code to be executed
})


 element = The current element being processed in array.
 index(optional) = The index of the current element being process in the array
 arrayName(optional) = The array object itself

*/

let arr2 = [100, 200, 300, 400, 500]
let discount = 0.8

const discountedPrice = arr2.map(function (price) {
    return price * discount
})

console.log(discountedPrice);

console.log("***********filter Method******************");

// 13. filter(fun) - Creates new array with the results of calling A function on every element of an array.
// Either have exactly same number of element or less than array
// Return array with the element that pass the test implemented by the provided funtion.

// syntax: - 
/*

arrayName.filter(function(element, index, arrayName)
{
    // code to be executed
})

element = The current element being processed in array.
index(optional) = The index of the current element being process in the array
arrayName(optional) = The array object itself

*/

const sales = [
    { category: "Fashion", sale: 400000 },
    { category: "Electronics", sale: 600000 },
    { category: "Home", sale: 700000 },
    { category: "Mobile", sale: 200000 }
]

const saleDetails = sales.filter(function (offer) {
    return offer.sale > 500000
})

console.log(saleDetails);

const saleDetails1 = sales.filter((offer) => offer.sale > 500000)
console.log(saleDetails1);


console.log("***********Reduce Method******************");

// 14. reduce(fun , initialValue(optional)) - Function will apply on every element on array and return the result as a single value.
// syntax: - 
/*

arrayName.reduce(function(accumlator, currentValue, index, array)
{
  // code to beexecuted
} 
, initialValue)

*/

// accumlator = The accumalated value that we get from the previous iteration
// currentValue = The current element being processed in array.
// index(optional) = The index of the current element being process in the array
// arrayName(optional) = The array object itself

let myArr = [12, 10, 20, 30]

let sum = 0
for (let i = 0; i < myArr.length; i++) {

    sum = sum + myArr[i]

}

console.log(sum);


let totalSum = myArr.reduce(function (sum, num) {
    return sum + num
})
console.log(totalSum);

let totalSum1 = myArr.reduce((sum, num) => sum + num)
console.log(totalSum1);

let myName = ["Mahendra", "Pratap", "Dube"]

let sum2 = myName.reduce(function (acc, word) {
    return acc + " " + word
})

console.log(sum2);

// console.log("***********Some Method******************");

// // 15. some(fun) - Check whether at least one element in the array passes the function then it will return true value else false value.
// // syntax: -
// // arrayName.sum(function(element, index arrayName){......})
// // element = The current element being processed in array.
// // index(optional) = The index of the current element being process in the array
// // arrayName(optional) = The array object itself

// let myArr1 = [12 , 13 , 24 , 35]

// let isEven = myArr1.some(function(num){
//     return num%2 == 0
// })

// console.log(isEven);

// console.log("***********Every Method******************");

// // 16. every(fun) - Check whether all the element in the array passes the function then it will return true value else false value.
// // syntax: -
// // arrayName.every(function(element, index arrayName){......})
// // element = The current element being processed in array.
// // index(optional) = The index of the current element being process in the array
// // arrayName(optional) = The array object itself

// let isEven1 = myArr1.every(function(num){
//     return num%2 == 0
// })

// console.log(isEven1);




// What is diff bet push & unshift
// What is diff bet pop & shift
// what is diff bet splice & slice
