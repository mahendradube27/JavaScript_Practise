/*
## 5. Remove duplicate elements from an array
**Input:** `[1, 2, 2, 3, 3]`\
**Output:** `[1, 2, 3]`
*/

function test(arr){
    let result = [...new Set(arr)]
    return result
}

console.log(test([1, 2, 2, 3, 3]))

function test2(arr){
    let result = []

    for(let num of arr){
        if(result.includes(num) === false){
            result.push(num)
        }
    }
    return result
}

console.log(test2([1, 2, 2, 3, 3]))