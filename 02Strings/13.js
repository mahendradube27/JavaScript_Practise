/*
## 13. Check if a string contains only digits
**Input:** `12345`\
**Output:** `true`
*/

function test(str){
     
    let result = !isNaN(Number(str))
    return result
}

console.log(test("Mahi"))
console.log(test("12345"))