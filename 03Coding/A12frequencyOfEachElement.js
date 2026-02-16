//Find Frequency of Each Element

function frequencyOfEachElement(arr){

    const result = {};

    for(let num of arr){
        result[num] = (result[num] || 0) + 1;
    }

    return result
}

let arr = [1,2,2,3,3,3,4,4,4,5,5,5,5,5,6,6,6,6,6,6,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9]

console.log(frequencyOfEachElement(arr));

function frequencyOfEachWord(arr){

    let result = {}

    for (let word of arr){

        result[word] = (result[word] || 0 ) +1

    }

    return result

}
let words = ["apple", "banana", "apple", "orange", "banana", "apple"];
console.log(frequencyOfEachWord(words));

console.log("############### P ###############")

function freElement(arr){

    let result = {}

    for(let num of arr){

        result[num] = (result[num] || 0) + 1

    }

    return result
}

let arr1 = [1,2,2,3,3,3,4,4,4,5,5,5,5,5,6,6,6,6,6,6,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9]

console.log(freElement(arr1));