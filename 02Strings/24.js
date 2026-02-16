/*
## 24. Replace spaces in a string with `%20`
**Input:** `Hello World`\
**Output:** `Hello%20World`
*/

function test(str){
     
    let result = str.replaceAll(" " , '%20')
    return result
}

console.log(test("Hello World"))