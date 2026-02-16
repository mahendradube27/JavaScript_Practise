// Reverse an Array 

function reverseArray(arr) {

    let result = arr.reverse()
    return result

}

console.log(reverseArray([1, 2, 3, 4, 5, 6, 7, 8]));

console.log("******************************************");

// Reverse an Array using for loop

function reverseArrayUsingLoop(arr) {

    let result = []
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i])
    }

    return result
}

console.log(reverseArrayUsingLoop([1, 2, 3, 4, 5, 6, 7, 8]));


console.log("############ P #############")

function rev(arr){

    let result = arr.reverse()
    return result
}

console.log(rev([1, 2, 3, 4, 5]))

function rev1(arr){

    let result = []
    
    for(let i = arr.length - 1 ; i>=0 ; i--){
         result.push(arr[i])
    }

    return result
}

console.log(rev1([1, 2, 3, 4, 5]))
