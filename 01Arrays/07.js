/*
## 7. Find the sum of all elements in an array
**Input:** `[1, 2, 3, 4]`\
**Output:** `10`
*/

function test(arr){
    
   let sum = 0

   for(let num of arr){
    sum = sum  + num
   }
    return sum

}

console.log(test([1, 2, 3, 4]))
console.log(test([1 , 4 ,2 ,3 , 5 , 5]))


function test2(arr){
    
   let sum = arr.reduce((a ,b) => a + b , 0)
   return sum

}

console.log(test2([1, 2, 3, 4]))
console.log(test2([1 , 4 ,2 ,3 , 5 , 5]))