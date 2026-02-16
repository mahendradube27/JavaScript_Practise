/*
## 19. Sort an array of 0s, 1s, and 2s
**Input:** `[0, 2, 1, 2, 0]`\
**Output:** `[0, 0, 1, 2, 2]`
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

console.log(test([0, 2, 1, 2, 0]))