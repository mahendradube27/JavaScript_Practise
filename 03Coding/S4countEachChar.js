// Count occurrences of each character in a string

function countEachChar(str){

    const charCount = {}

    for (let char of str){

        char = char.toLowerCase()  // Optional: Convert to lowercase for case-insensitive counting
        charCount[char] = (charCount[char] || 0) + 1
    }

    return charCount
}

console.log(countEachChar('Mama'));
console.log(countEachChar('Playwright'));
console.log(countEachChar('Mahendra'));

// console.log("##################################################");

// function charC(str){

//     const charCount = {}

//     for(let char of str){

//         charCount[char] = (charCount[char] || 0 ) +1
//     }

//     return charCount
// }

// console.log(charC('Mama'));
// console.log(charC('Playwright'));
// console.log(charC('Mahendra'));

/*

Explanation:
Initialize an Object:

const charCount = {}; is used to store the frequency of each character.
Iterate Through the String:

for (let char of str) iterates over each character in the string.
Count Characters:

charCount[char] = (charCount[char] || 0) + 1; increments the count for the character. If the character is not already in the object, it initializes the count to 0 and then adds 1.
Case-Insensitive Counting (Optional):

char = char.toLowerCase(); ensures that uppercase and lowercase letters are treated as the same character.

*/