/*
## 20. Find the majority element in an array
**Input:** `[2, 2, 1, 2, 3, 2, 2]`\
**Output:** `2`
*/

function test(arr){

    let numCount = {}
    let maxCount = 0
    let maxNum = []

    for(let num of arr){
        numCount[num] = (numCount[num] || 0 ) + 1
    }

    for(let key in numCount){

        if(numCount[key]>maxCount){
            maxCount = numCount[key]
            maxNum = [Number(key)]
        }

        else if(numCount[key] === maxCount){
            maxNum.push(Number(key))
        }

    }

    return maxNum
}

console.log(test([2, 2, 1, 2, 3, 2, 2]))
console.log(test([2, 4 , 1, 4, 3, 2, 2 , 4]))