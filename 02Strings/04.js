/*
## 4. Count vowels and consonants in a string
**Input:** `Automation`\
**Output:** `Vowels: 5, Consonants: 5`
*/
function test(str){
     
    let vowels = 'aeiou';
    let str1 = str.toLowerCase();
    let vowelsCount = 0 ;
    let consonantsCount = 0 ;

    for(let char of str1){
        if(vowels.includes(char)) {
                vowelsCount ++ ;
        }

        else if (char >= 'a' && char <= 'z') {
            consonantsCount++ ;
        }
    }

    console.log(`Vowels = ${vowelsCount}`)
    console.log(`Constanant = ${consonantsCount}`)
  
}

test("Automation")
