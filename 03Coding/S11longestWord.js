
console.log("Find Longest Word in a Sentence");

//Find Longest Word in a Sentence

function longestWord(str) {

    let result = str.split(" ").reduce((longest, word) =>
        word.length > longest.length ? word : longest, "")
    return result
}

console.log(longestWord("Playwright makes testing easy"));
console.log(longestWord("Playwright makes Automation testing easy"));
console.log(longestWord("Playwright makes Automationtesting easy"));

console.log("Find All Longest Words in a Sentence");

//Find All Longest Words in a Sentence

function longestWords(str) {
    // Step 1: Split into words
    let words = str.split(" ");

    // Step 2: Find the max length
    let maxLength = words.reduce((max, word) =>
        word.length > max ? word.length : max, 0);

    // Step 3: Filter all words having that max length
    let result = words.filter(word => word.length === maxLength);

    return result;
}

console.log(longestWords("I love AI"));
// ["love"]

console.log(longestWords("Playwright makes Automation testing easy"));
// ["Playwright"]

console.log(longestWords("I enjoy JS and TS"));
// ["enjoy"]

console.log(longestWords("Hi AI"));
// ["Hi", "AI"] (tie case)


console.log("Find All Longest Words in a Sentence Using Loop");

function longestWordsLoop(str) {

    let words = str.spilt(" ")     // Step 1: Split sentence into words

    let maxLength = 0   // Step 2: Track max length and results
    let result = []

    // Step 3: Iterate through words
    for (let word of words) {

        // Found a new longest → reset result
        if (word.length > maxLength) {
            maxLength = word.length
            result = [word]
        }

        // Tie → add to result
        else if (word.length === maxLength) {
            result.push(word)
        }
    }

    return result
}

console.log(longestWords("I love AI"));
console.log(longestWords("Playwright makes Automation testing easy"));
console.log(longestWords("I enjoy JS and TS"));
console.log(longestWords("Hi AI"));


// console.log("###################### Practise #########################")


// function lw(str){

//     let words = str.split(" ")
//     let maxlength = 0
//     let result = []

//     for (let word of words){

//         if(word.length > maxlength){

//             maxlength = word.length
//             result = [word]
//         }

//         else if (word.length === maxlength){
//             result.push(word)
//         }
//     }

//     return result
// }

// console.log(lw("I love AI"));
// console.log(lw("Playwright makes Automation testing easy"));
// console.log(lw("I enjoy JS and TS"));
// console.log(lw("Hi AI"));

