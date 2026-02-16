/*
## 17. Find the longest substring without repeating characters
**Input:** `abcabcbb`\
**Output:** `3`
*/

function test(str){
   
   let maxLen = 0;

   for(let i = 0 ; i < str.length ; i++){

    let seen = ""

    for(let j = i ; j < str.length ; j++){
        if(seen.includes(str[j])){
            break
        }

        seen = seen + str[j]
        console.log(seen) // debug
        maxLen = Math.max(maxLen , seen.length)
    }
   }

   return maxLen
}

console.log("OUTPUT:", test("abcabcbbd"))
