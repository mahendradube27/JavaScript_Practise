/*
## 14. Rotate an array by K positions
**Input:** `[1, 2, 3, 4, 5]`, `k = 2`\
**Output:** `[4, 5, 1, 2, 3]`
*/

function test(arr , k){

    k = k%arr.length
    let part1 = arr.slice(-k)  
    let part2 = arr.slice(0 , -k)  
    let result = part1.concat(part2)
    return result
}

console.log(test([1, 2, 3, 4, 5], 2))