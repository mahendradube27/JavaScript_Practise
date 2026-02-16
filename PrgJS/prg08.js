// Check string Anagram

function checkStringAnagram(string1, string2) {

    let str1 = string1.toLowerCase().split('').sort().join('')
    let str2 = string2.toLowerCase().split('').sort().join('')

    // console.log(str1);
    // console.log(str2);

    if (str1 === str2) {
        console.log("String is Anagram");
    }

    else {
        console.log("String is not Anagram");
    }
}

checkStringAnagram("Army" , "Mary")
checkStringAnagram("Army" , "Not")