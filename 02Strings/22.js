/*
## 22. Find the longest palindromic substring
**Input:** `babad`\
**Output:** `bab`
*/

function test (str){

    let longest = ""

    for(let i =0 ; i < str.length ; i++){
        for(let j = i+1 ; j <= str.length ; j++){

            let sub = str.slice(i , j)
            let reversed = sub.split("").reverse().join("")
            if(sub === reversed && sub.length > longest.length){
                longest = sub
            }
        }
    }

    return longest
}

console.log(test('babadmadam'))