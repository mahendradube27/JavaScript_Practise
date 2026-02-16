/*
## 26. Find the longest common prefix among strings
**Input:** `['flower', 'flow', 'flight']`\
**Output:** `fl`
*/

function test(str) {

    if (str.length === 0 ) return ""

    let prefix = str[0]

    for(let i = 0 ; i < str.length ; i++){

        while(str[i].indexOf(prefix) !== 0){
            prefix = prefix.slice(0 , -1)
        }
    }

    return prefix
}

console.log(test(['flower', 'flow', 'flight']))
