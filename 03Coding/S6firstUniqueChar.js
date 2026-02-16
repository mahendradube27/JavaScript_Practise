//5. Find First Non-Repeated Character

function firstUniqueChar(str) {

    for (let char of str) {

        if (str.indexOf(char) === str.lastIndexOf(char))
            return char

    }

    return null

}

console.log(firstUniqueChar('mama'));
console.log(firstUniqueChar('swiss'));
console.log(firstUniqueChar('mamak'));



// console.log("####################################")

// function nonRChar(str) {

//     for (let char of str) {

//         if (str.indexOf(char) === str.lastIndexOf(char))
//         return char
//     }

//     return null
// }

// console.log(nonRChar('mama'));
// console.log(nonRChar('swiss'));
// console.log(nonRChar('mamak'));
