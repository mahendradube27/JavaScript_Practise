// Remove All Duplicate Characters

function removedDuplicates(str){
    
    return [...new Set(str)].join("")

}

console.log(removedDuplicates("MMaammaa"));

console.log("*********************************");

function removedDuplicates1(str1){

    const str = str1.toLowerCase()
    
    return [...new Set(str)].join("")

}

console.log(removedDuplicates1("MMaammaa"));

console.log("*********************************");


function removedDuplicates3(str){

    let result = ""

    for (let char of str) {
        if(result.includes(char)===false){
            result = result + char
        }
    }

    return result
}

console.log(removedDuplicates3("programming"));
console.log(removedDuplicates3("MMaammaa"));


console.log("############################ Practise ##############################")

// function s1(str){

//     return [... new Set(str)].join("")
// }

// console.log(s1("nana"))


// function s2(str){

//     let result = ""

//     for(let char of str){

//         if(result.indexOf(char) === -1){
//             result = result + char
//         }
//     }

//     return result
// }

// console.log(s2("nana"))
// console.log(s2("programming"));
// console.log(s2("MMaammaa"));

