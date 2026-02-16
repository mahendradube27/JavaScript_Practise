/*
## 3. Count vowels in a string
**Input:** `Mahendra`\
**Output:** `3`
*/


function test(str){
     
   let vowels = 'AEIOUaeiou';
   let count = 0 ;

   for(let char of str){
      if(vowels.includes(char)){
        count++
      }
   }

   return count ; 
}

console.log(test("Mahi")) ;
console.log(test("madam")) ;
console.log(test("Mahendra")) ;

function test2(str){
     
   let vowels = 'AEIOUaeiou';
   let vowelsCount = { } ;

   for(let char of str){
      if(vowels.includes(char)){
        vowelsCount[char] = (vowelsCount[char] || 0) + 1
      }
   }

   return vowelsCount
}

console.log(test2("Mahi"))
console.log(test2("madam"))
console.log(test2("Mahendra"))