
/*
## 7. Check if two strings are anagrams
**Input:** `listen`, `silent`\
**Output:** `true`

*/


function test(str1 , str2){
     
    let result1 = str1.split("").sort().join("");
    let result2 = str2.split("").sort().join("");
    return result1 === result2
}

console.log(test("listen" , "silent"))