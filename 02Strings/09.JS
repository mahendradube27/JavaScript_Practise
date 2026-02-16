/*
## 9. Remove duplicate characters from a string
**Input:** `programming`\
**Output:** `progamin`
*/

function test(str){
     
    let result = ""

    for(let i = 0 ; i < str.length ; i++){
        if(result.includes(str[i]) === false){
            result = result + str[i]
        }
    }
    return result
}

console.log(test("programming"))

function test2(str){
     
    let result = ""

    for(let char of str){
        if(result.includes(char) === false){
            result = result + char
        }
    }
    return result
}

console.log(test2("programming"))