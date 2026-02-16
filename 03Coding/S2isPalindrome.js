//2. Check Palindrome String

function isPalindrome(str) {

    const result = str.split("").reverse().join("")
    if (str === result) {
        return `'${str}' is Palindrome String`;
    }

    else {
        return `'${str}' is not Palindrome String`
    }
}

console.log(isPalindrome('madam'));
console.log(isPalindrome('hello'));

console.log("######################################################");

function isPalindrome1(str1) {

    const result = str1.split("").reverse().join("")
    return str1 === result
}

console.log(isPalindrome1('madam'));
console.log(isPalindrome1('hello'));

// console.log("######################################################");

// function isPal(str) {

//     let rev = str.split("").reverse().join("")
//     if (rev === str) {
//         console.log("is palindrome")
//     }

//     else {
//         console.log("is not palindrome")
//     }

// }

// isPal("naan")
// isPal("nam")