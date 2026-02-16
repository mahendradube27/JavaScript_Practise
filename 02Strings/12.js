/*
## 12. Capitalize the first letter of each word
**Input:** `hello world`\
**Output:** `Hello World`
*/

function test(str){
     
    let words = str.split(" ")
    let result = []

    for(let word of words){
        
        let u = word[0].toUpperCase();
        let str2 = u + word.slice(1)
        result.push(str2)

    }
    return result.join(" ")
}

console.log(test("hello world"))
console.log(test("mahendra dube"))

function capitalizeWords(str){
    
    let result = str.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

    return result
}

console.log(capitalizeWords("hello world"))
console.log(capitalizeWords("mahendra dube"))