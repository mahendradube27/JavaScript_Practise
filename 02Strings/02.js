/*

## 2. Check if a string is a palindrome
**Input:** `madam`\
**Output:** `true`

*/

function test(str){
     
    let result = str.split('').reverse().join('')
    if(str === result){
        return `${str} is Palindrom String`
    }
    else {
        return `${str} is not Palindrom String`
    }
}

console.log(test("Mahi"))
console.log(test("madam"))