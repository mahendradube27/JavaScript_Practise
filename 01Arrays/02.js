/*
## 2. Find the largest element in an array
**Input:** `[10, 5, 20, 8]`\
**Output:** `20`
*/

function test(arr){
    let result = arr.sort((a , b) => b - a)
    return result[0]
}

console.log(test([10, 5, 20, 8]))

function test2(arr){
    let max = arr[0]

    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] > max){
            max = arr[i]
        }
    }

    return max
}

console.log(test2([10, 5, 20, 8]))