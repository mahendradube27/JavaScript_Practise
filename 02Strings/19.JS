/*
## 19. Replace characters in a string
**Input:** `banana`\
**Output:** `b@n@n@`
*/

function test(str){
     
    let result = str.replaceAll('a' , '@')
    return result
}

console.log(test("banana"))