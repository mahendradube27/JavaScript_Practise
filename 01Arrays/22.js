/*
## 22. Split an array into chunks of given size
**Input:** `[1, 2, 3, 4, 5]`, `size = 2`\
**Output:** `[[1,2],[3,4],[5]]`
*/

function test(arr , size){

    let result = []

    for(let i = 0 ; i < arr.length ; i = i + size){
        result.push(arr.slice(i , i + size))
    }

    return result
  
}

console.log(test([1, 2, 3, 4, 5] , 2))
