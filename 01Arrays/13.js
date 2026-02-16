/*
## 13. Find the union of two arrays
**Input:** `[1, 2, 3]`, `[2, 3, 4]`\
**Output:** `[1, 2, 3, 4]`
*/

function test(arr1 ,arr2){

    let result1 = arr1.concat(arr2)
    let result = [...new Set(result1)]
    
    return result
}

console.log(test([1, 2, 3] , [2, 3, 4]))

function test2(arr1 ,arr2){

    let result1 = arr1.concat(arr2)
    let result = []

    for(let num of result1){
        if(result.includes(num) === false){
            result.push(num)
        }
    }
    
    return result
}

console.log(test2([1, 2, 3] , [2, 3, 4]))