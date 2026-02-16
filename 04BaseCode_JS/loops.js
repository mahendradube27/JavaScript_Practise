// Loops = Loops will execute the same block of code multiple times.

// 1. For Loop
  // a. Traditional for loop (for loop)
  // b. for... off loop - Loop through arrays - [1,2,3,4]
  // c. for... in loop - Loop throgh properties of object - {key : value}
// 2. While Loop
// 3. Do While Loop

console.log("************For Loop***********");

// 1. For Loop
/* syntax :- 

for(initiliazation ; condition ; increment/decrement) {
   // bock of code
   //break
}

initiliazation = initilize the variable to start the execution. Ex. let i = 0 
condition - condition to check whether loop should continue or not. Ex.  i<=5
increment/decrement - the variable after each iteration. Ex.  i++

*/

for(let i=1;i<=10;i++){
    console.log(i);
}

// infinite loop - 

// for( let i = 0 ; ; i++){
//     console.log("Infinite Loop - " , i);
// }


console.log("*******While Loop********")

// 2. While Loop - if we dont know number of interations we need to run while loop
/* syntax - 

initialization
while (condtion){
   //code to be executed
   increment/decrement
}

*/

// 10...1

let i = 10
while(i>=1){
  console.log(i);
  i--     // decrement variable after each iteration
}

console.log("*******Do While Loop********")

// 3. Do While Loop - - if we want to run loop at least once before checking condition.
/* syntax - 

initialize the value
do {
    //code to be executed
     increment/decrement
}
while (condtion);
*/

let k = 10
do{
    console.log(k);
    k--
}

while(k>10)

