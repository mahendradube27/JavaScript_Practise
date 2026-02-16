// Loops will execute the same block of code multiple times.

console.log("*******For Loop********")

// 1. for loop - Traditionl loop
// if we know number of interations we need to run for loop
/*syntax : 
 
for (initialization ; condition ; increment/decrement){
  // code to be execuated
}

initialization - initilize the variable to start execution. Ex. let i=0 
condition - condition to check whether loop should continue or not. Ex. - i<5
increment/decrement - the variable after each iteration. Ex. - i++

*/

for (let i = 1 ; i<=5 ; i++){
    console.log(i)
}

console.log("*******While Loop********")

// while loop - if we dont know number of interations we need to run used while loop
/* syntax - 

initialize the value
while (condtion){
   //code to be executed
   increment/decrement
}

*/

let j = 1
while (j<=5){
    console.log(j)
    j++
}

console.log("*******Do While Loop********")

// do while loop - if we want to run loop at least once before checking condition.
/* syntax - 

initialize the value
do {
    //code to be executed
     increment/decrement
}
while (condtion);
*/

let k = 1
do {
    console.log(k)
    k++
}
while (k<=5);

console.log("*******For Of Loop********")

// for of loop - This loop used to iterate over iteratable object - Array, String etc.


console.log("*******For In Loop********")

// for in loop - This loop used to iterate over peoperties of an object - {name : Rahul}

