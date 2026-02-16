/*
## 1. Reverse a string
**Input:** `Mahi`\
**Output:** `ihaM`

*/


function test(str){
     
    let result = str.split('').reverse().join('')
    return result
}

console.log(test("Mahi"))