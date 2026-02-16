/*
## 17. Merge two sorted arrays
**Input:** `[1, 3, 5]`, `[2, 4, 6]`\
**Output:** `[1, 2, 3, 4, 5, 6]`
*/

function test(arr1 , arr2){

    let merged = arr1.concat(arr2)

    for (let i = 0 ; i < merged.length ; i++){
        for (let j = i + 1 ; j < merged.length ; j++){
          if(merged[i]>merged[j]){
            let temp = merged[i]
            merged[i] = merged[j]
            merged[j] = temp
          }
    }
    }
    return merged

}

console.log(test([1, 3, 5], [2, 4, 6]))


function test(arr1 , arr2){

    let merged = arr1.concat(arr2).sort((a , b) => a - b)

    return merged

}

console.log(test([1, 3, 5], [2, 4, 6]))

