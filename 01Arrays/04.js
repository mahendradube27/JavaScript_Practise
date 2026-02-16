/*
## 4. Find the second largest element in an array
**Input:** `[10, 5, 20, 8]`\
**Output:** `10`
*/

function test(arr){
    let result = arr.sort((a , b) => b - a)
    return result[1]
}

console.log(test([10, 5, 20, 8]))

function test2(arr){
    let largest = -Infinity
    let secondLargest = -Infinity

    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] > largest){
            secondLargest = largest
            largest = arr[i]
        }

        else if(arr[i] < largest && arr[i] > secondLargest){
            secondLargest = arr[i]
        }
    }

    return secondLargest
}

console.log(test2([ 5, 20, 8 , 9 , 10 , 19]))