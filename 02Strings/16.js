/*
## 16. Check if a string contains a substring
**Input:** `playwright`, `wright`\
**Output:** `true`
*/

function test(str){
     
    let result = str.includes('wright')
    return result
}

console.log(test("playwright"))