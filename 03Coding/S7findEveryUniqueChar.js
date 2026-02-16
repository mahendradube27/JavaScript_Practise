// Find every unique character

function findEveryUniqueChar(str) {

    const uniqueChars = []

    for (let char of str) {
        if (str.indexOf(char) === str.lastIndexOf(char)) {
            uniqueChars.push(char) // Add the unique character to the array
        }
    }

    return uniqueChars // Return the array of unique characters
}

console.log(findEveryUniqueChar('swiss'));
console.log(findEveryUniqueChar('mama'));
console.log(findEveryUniqueChar('abcdefghij'));
console.log(findEveryUniqueChar('aaabbbccc'));

// console.log("##################################")

// function everyUChar(str){

//     const uniqueChars = []

//     for(let char of str){

//         if (str.indexOf(char) === str.lastIndexOf(char)){
//             uniqueChars.push(char)
//         }
//     }

//     return uniqueChars
// }

// console.log(findEveryUniqueChar('swiss'));
// console.log(findEveryUniqueChar('mama'));
// console.log(findEveryUniqueChar('abcdefghij'));
// console.log(findEveryUniqueChar('aaabbbccc'));