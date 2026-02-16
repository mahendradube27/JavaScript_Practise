/*
## 11. Move all zeros to the end of the array
**Input:** `[0, 1, 0, 3, 12]`\
**Output:** `[1, 3, 12, 0, 0]`
*/

function test(arr){

    let result = []
    let zeros = 0

   for(let num of arr){
    if(num !== 0){
       result.push(num)
    }
    else {
        zeros++
    }
    }
   

   while (zeros--){
    result.push(0)
   }
    return result
}

console.log(test([0, 1, 0, 3, 12]))



function test2(arr){

    let part1 = arr.filter(num => num !== 0)
    let part2 = arr.filter(num => num === 0)
    let result = part1.concat(part2)
    return result
}

console.log(test2([0, 1, 0, 3, 12]))