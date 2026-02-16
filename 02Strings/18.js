/*
## 18. Check if one string is a rotation of another
**Input:** `ABCD`, `CDAB`\
**Output:** `true`
*/

function test(str1 , str2){
     
    let result = str1.length === str2.length && (str1 + str1).includes(str2)
    return result
}

console.log(test(`ABCD`, `CDAB`))
console.log(test(`ABCD`, `CADB`))