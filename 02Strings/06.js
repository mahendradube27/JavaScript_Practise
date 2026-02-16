/*
## 6. Reverse words in a sentence
**Input:** `I love JS`\
**Output:** `JS love I`

*/

function test(str){
     
    let result = str.split(' ').reverse().join(' ')
    return result
}

console.log(test("I love JS"))