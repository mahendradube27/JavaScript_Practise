// 4. Check if Two Strings are Anagrams

function isAnagram(str1, str2) {

    let result = (str1.split("").sort().join("") === str2.split("").sort().join(""))

    return result
}

console.log(isAnagram("silent", 'listen'));
console.log(isAnagram('Hello', 'World'));
console.log(isAnagram("Silent", 'Listen'));

console.log("*******************************************");

function isAnagram1(str1, str2) {

    let result = (str1.toLowerCase().split("").sort().join("") === str2.toLowerCase().split("").sort().join(""))

    return result
}

console.log(isAnagram1("silent", 'listen'));
console.log(isAnagram1('Hello', 'World'));
console.log(isAnagram1("Silent", 'Listen'));


//  console.log("################################################")

//  function anag(str1 , str2){

//     const l1 = str1.split("").sort().join("")
//     const l2 = str2.split("").sort().join("")

//     if(l1 === l2){
//         return "is Anagram"
//     }

//     else {
//         return "is not Anagram"
//     }
//  }

//  console.log(anag("silent" , "listen"))
//  console.log(anag("Silent" , 'Listen'));