/*
## 11. Find the longest word in a string
**Input:** `I love automation testing`\
**Output:** `automation`
*/

function test(str){
     
   let words = str.split(" ")
   let longestWord = []
   let maxLength = 0

   for(let word of words){
    if(word.length > maxLength){
        maxLength = word.length
        longestWord = [word]
    }

    else if (word.length === maxLength){
        longestWord.push(word)
    }
   }

   return longestWord.join(", ")
}

console.log(test("I love automation testing with JavaScript"))

