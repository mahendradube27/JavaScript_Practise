//Remove Duplicates

function removeDuplicates(arr){

    let result = [...new Set(arr)]
    return result
    
}


console.log(removeDuplicates([1,1,2,2,3,3,4,4]));
console.log(removeDuplicates([1,2,3,4]));

function removeDuplicates01(arr){

    let result = []

    for (let char of arr){
        if(result.includes(char)===false){
            result.push(char)
        }
    }

    return result
}

console.log(removeDuplicates01([1,1,2,2,3,3,4,4]));
console.log(removeDuplicates01([1,2,3,4]));

console.log("############ P ###############")

function noDupli(arr){

    let result = [...new Set(arr)]
    return result
}

console.log(noDupli([1,1,2,2,3,3,4,4]));
console.log(noDupli([1,2,3,4]));

