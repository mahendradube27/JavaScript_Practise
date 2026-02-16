/*
## 18. Sort an array without using built-in sort
**Input:** `[4, 2, 1, 3]`\
**Output:** `[1, 2, 3, 4]`
*/

function test(arr){

    for(let i = 0 ; i < arr.length ; i++){
        for(let j = i + 1 ; j < arr.length ; j++){
        if(arr[i] > arr[j]){
            let temp = arr[i]
            arr[i] = arr[j]
            arr[j] = temp
        }
    }
    }

    return arr

}

console.log(test([4, 2, 1, 3]))