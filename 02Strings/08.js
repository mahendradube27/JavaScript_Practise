/*
## 8. Count occurrences of each character in a string
**Input:** `hello`\
**Output:** `{ h:1, e:1, l:2, o:1 }`
*/

function test(str){
     
   let charCount = {};

   for(let char of str){
    charCount[char] = (charCount[char] || 0 ) + 1
   }

   return charCount
}

console.log(test("hello"))