/*
## 5. Find the first non-repeating character in a string
**Input:** `aabbcdd`\
**Output:** `c`
*/

function test(str){
     
    for(let char of str){
        if(str.indexOf(char) === str.lastIndexOf(char)){
            return char
        }
    }
}

console.log(test("aabbcdd"))