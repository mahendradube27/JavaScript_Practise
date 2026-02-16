/*
## 10. Find duplicate characters in a string
**Input:** `testautomation`\
**Output:** `t, a, o`
*/

function test(str){
     
    let result = []

    for(let char of str){
        if(str.indexOf(char) !== str.lastIndexOf(char)){
            result.push(char)
        }
    }
    return [...new Set(result)].join(',')
}

console.log(test("testautomation"))

function findDuplicates(str){

    let charCount = {}
    let duplicates = []

    for(let char of str){
        charCount[char] = (charCount[char] || 0 ) + 1
    }

    for(let char of charCount){
        if(charCount[char] > 1){
            duplicates.push(char)
        }
    }

    return duplicates.join(",")
}

console.log(test("testautomation"))