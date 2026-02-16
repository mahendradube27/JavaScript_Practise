/*
## 21. Check if a string has balanced parentheses
**Input:** `{[()]}`\
**Output:** `true`
*/

function test(str){

    let stack = []

    for(let char of str){
        if(char ==='(' || char === '{' || char === '['){
            stack.push(char)
        }

        else {
            let last = stack.pop()

            if (
                char === '(' && last !== ')' ||
                char === '{' && last !== '}' ||
                char === '[' && last !== ']' 
            ) {
                return false
            }

        }
    }

    return stack.length === 0
}

console.log(test("{[()]}"))