/*
## 12. Find the intersection of two arrays
**Input:** `[1, 2, 3]`, `[2, 3, 4]`\
**Output:** `[2, 3]`
*/

function test2(arr1 ,arr2){

    let result = arr1.filter(num => arr2.includes(num))
    
    return result
}

console.log(test2([1, 2, 3] , [2, 3, 4]))