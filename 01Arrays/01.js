/*
## 1. Reverse an array
**Input:** `[1, 2, 3, 4]`\
**Output:** `[4, 3, 2, 1]`
*/

function test(arr){
    let result = arr.reverse()
    return result
}

console.log(test([1, 2, 3, 4]))

function test2(arr){
    let result = []

    for(let i = arr.length - 1 ; i>=0 ; i--){
        result.push(arr[i])
    }
    return result
}

console.log(test2([1, 2, 3, 4]))