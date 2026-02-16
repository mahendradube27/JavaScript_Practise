/*
## 10. Count frequency of each element in an array
**Input:** `[1, 2, 2, 3]`\
**Output:** `{1:1, 2:2, 3:1}`
*/

function test(arr){
   let result = {}

   for(let num of arr){
    result[num] = (result[num] || 0) + 1
   }
  
   return result

}

console.log(test([1, 2, 2, 3]))
