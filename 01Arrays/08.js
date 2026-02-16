/*
## 8. Find the missing number in an array (1 to N)
**Input:** `[1, 2, 4, 5]`\
**Output:** `3`
*/

function test(arr){
   
    let n = arr.length + 1 
    let Esum =  (n*(n + 1)/2)
    let Asum = arr.reduce((a , b) => a + b , 0)

    return Esum - Asum

}

console.log(test([1, 2, 3 , 4, 5 , 7]))
