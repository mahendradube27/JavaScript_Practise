/*
## 23. Find the longest consecutive sequence in an array
**Input:** `[100, 4, 200, 1, 3, 2]`\
**Output:** `4`
*/

function test(arr){

   if (arr.length === 0) return 0

   arr.sort((a , b)=> a - b)

   let maxLen = 1
   let curLen = 1

   for(let i = 0 ; i < arr.length ; i++){

    if(arr[i] === arr[i - 1]){
        continue
    }

    if(arr[i] === arr[i - 1] + 1){
        curLen++
    }

    else {
        curLen = 1
    }

    maxLen = Math.max(maxLen , curLen)
   }

   return maxLen
}

console.log(test([100, 4, 200, 1, 3, 2, 5]))
