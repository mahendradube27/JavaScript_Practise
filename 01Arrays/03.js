/*
## 3. Find the smallest element in an array
**Input:** `[10, 5, 20, 8]`\
**Output:** `5`
*/

function test(arr){
    let result = arr.sort((a , b) => a - b)
    return result[0]
}

console.log(test([10, 5, 20, 8]))

function test2(arr){
    let min = arr[0]

    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] < min){
            min = arr[i]
        }
    }

    return min
}

console.log(test2([10, 5, 20, 8]))