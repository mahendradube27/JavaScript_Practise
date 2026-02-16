/*
## 6. Check if an array is sorted
**Input:** `[1, 2, 3, 4]`\
**Output:** `true`
*/

function test(arr){
    
    for(let i = 0 ; i < arr.length - 1 ; i++){
        if(arr[i] > arr[i + 1]){
            return false
        }
    }

    return true

}

console.log(test([1, 2, 3, 4]))
console.log(test([1 , 4 ,2 ,3]))