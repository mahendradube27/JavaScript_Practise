
/*
## 15. Find the maximum subarray sum
**Input:** `[-2,1,-3,4,-1,2,1,-5,4]`\
**Output:** `6`
*/

function test(arr){

    let currentSum = arr[0]
    let maxSum = arr[0]

    for (let i = 0 ; i < arr.length ; i++){

        // either start new subarray or extend existing one
        currentSum = Math.max(arr[i] , currentSum + arr[i])

        // update maximum sum found so far
        maxSum = Math.max(currentSum , maxSum)
    }
    

    return maxSum

}

console.log(test([-2,1,-3,4,-1,2,1,-5,4]))

