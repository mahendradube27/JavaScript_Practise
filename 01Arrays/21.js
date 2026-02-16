/*
## 21. Find the first repeating element in an array
**Input:** `[1, 2, 3, 2, 4]`\
**Output:** `2`
*/

function test(arr){

    for(let num of arr){
        if(arr.indexOf(num) !== arr.lastIndexOf(num)){
            return num
        }
    }

}

console.log(test([1, 2, 3, 2, 4]))
console.log(test([1, 3 , 2, 3, 2, 4 , 2 , 3]))