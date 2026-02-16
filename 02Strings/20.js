/*
## 20. Find the maximum occurring character in a string
**Input:** `javascript`\
**Output:** `a`
*/

function test(str){
     
    let charCount = {}
    
    for(let char of str){
        charCount[char] = (charCount[char] || 0) + 1
    }

    let max  = 0 ;
    let maxChar = ''

    for(let key in charCount){
      if(charCount[key] > max){
        max = charCount[key]
        maxChar = key
      }

      else if(charCount[key] === max){
        maxChar = maxChar + ', ' + key
      }
    }

    return maxChar
}

console.log(test('maddamd'))
