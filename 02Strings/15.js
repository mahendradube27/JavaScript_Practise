/*
## 15. Remove spaces from a string
**Input:** `QA Automation`\
**Output:** `QAAutomation`
*/

function test(str){
     
    let result = str.replaceAll(" " , "")
    return result
}

console.log(test("QA Automation Testing"))