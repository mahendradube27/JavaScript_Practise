/*
## 14. Count the number of words in a string
**Input:** `Playwright is powerful`\
**Output:** `3`
*/

function test(str){
     
    let words = str.split(" ")
    return words.length
}

console.log(test("Playwright is powerful tool"))