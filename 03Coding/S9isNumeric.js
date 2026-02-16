//Check if String Contains Only Digits

function isNumeric(str){
    return /^\d+$/.test(str)
}

console.log(isNumeric("123456"));
console.log(isNumeric("ab12"));
console.log(isNumeric("12.12"));
console.log(isNumericNum1(" "));

console.log("**********************************************");

function isNumericNum(str){

    return str.split("").every(char => char >= "0" && char <= "9" )

}

console.log(isNumericNum("123456"));
console.log(isNumericNum("ab12"));
console.log(isNumericNum("12.12"));
console.log(isNumericNum1(" "));

console.log("**********************************************");

function isNumericNum1(str){

    return !isNaN(Number(str))

}

console.log(isNumericNum1("123456"));
console.log(isNumericNum1("ab12"));
console.log(isNumericNum1("12.12"));
console.log(isNumericNum1(" "));
console.log(isNumericNum1("-123456"));



console.log("################ Practise ########################")

// function isnana(str){

//     return !isNaN(Number(str))
// }

// console.log(isNumericNum1("123456"));
// console.log(isNumericNum1("ab12"));
// console.log(isNumericNum1("12.12"));
// console.log(isNumericNum1(" "));

// function isnan(str){

//     return str.split("").every(char => char >= "0" && char <= "9")

// }

// console.log(isnan("123456"));
// console.log(isnan("ab12"));
// console.log(isnan("12.12"));
// console.log(isnan(" "));


