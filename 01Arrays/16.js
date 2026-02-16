/*
## 16. Find a pair with a given sum in an array
**Input:** `[2, 7, 11, 15]`, `sum = 9`\
**Output:** `[2, 7]`
*/

function test(arr , k){

    let result = []

    for (let i = 0 ; i < arr.length ; i++){
        for (let j = i + 1 ; j < arr.length ; j++){
         if(arr[i] + arr[j] === k){
             result.push(arr[i] , arr[j])
         }
     }
    }
    return result

}

console.log(test([2, 7, 11, 15] , 9))

