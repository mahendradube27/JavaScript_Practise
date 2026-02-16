/*
## 9. Find duplicate elements in an array
**Input:** `[1, 2, 3, 2, 4]`\
**Output:** `2`
*/

function test(arr){
   let result = []
    for(let i = 0 ; i < arr.length ; i++){
        for(let j = i + 1 ; j < arr.length ; j++){
             if(arr[i] === arr[j] && !result.includes(arr[i])){
                result.push(arr[i])
             }
        }
    }
    
    return result

}

console.log(test([1, 2, 3, 2, 4 ,2 ,2]))
