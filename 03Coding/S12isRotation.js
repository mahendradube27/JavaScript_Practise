//Check if String is Rotation of Another

function isRotation(str1 , str2){

    let result = str1.length === str2.length && (str1 + str1).includes(str2)
    return result
}

console.log(isRotation("do" , "od"));
console.log(isRotation("Mahendra" , "Dube"));
console.log(isRotation("abcde", "cdeab")); // true
console.log(isRotation("abc", "cab"));     // true
console.log(isRotation("abc", "acb"));     // false

console.log("*************************************************");

function isRotation(str1 , str2){

    if(str1.length === str2.length && (str1 + str1).includes(str2)){
        console.log(`${str1} & ${str2} isRotation Strings`);
    }

    else {
        console.log(`${str1} & ${str2} is not Rotation Strings`);
    }
   
}

isRotation("do" , "od");
isRotation("Mahendra" , "Dube");
isRotation("abcde", "cdeab"); // true
isRotation("abc", "cab");     // true
isRotation("abc", "acb");     // false


console.log("###################### Practise ##########################")

// function isR(str1 , str2){

//     if(str1.length === str2.length && (str1 + str1).includes(str2)){
//         console.log(`${str1} and ${str2} are rotation`)
//     }
    
//     else {
//         console.log(`${str1} and ${str2} are not rotation`)
//     }
// }

// isR("do" , "od");
// isR("Mahendra" , "Dube");
// isR("abcde", "cdeab"); // true
// isR("abc", "cab");     // true
// isR("abc", "acb");     // false

