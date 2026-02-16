//  Rotate Array by K Steps

function rotateArray(arr , k){

    k = k%arr.length
    let part1 =arr.slice(-k)
    let part2 = arr.slice(0 ,-k)
    let result = [...part1 , ...part2]
    return result
}

let arr = [1,2,3,4,5]
console.log(rotateArray(arr , 2));

console.log(rotateArray(arr , 4));

console.log(rotateArray(arr , 7));

console.log(rotateArray(arr , 1));


console.log("############ P ###############")

function rotate(arr , k){

    k = k%arr.length
    let arr1 = arr.slice(-k)
    let arr2 = arr.slice(0 , -k)
    //let result = [...arr1 , ...arr2]
    let result = arr1.concat(arr2)
    return result
}

let arr1 = [1,2,3,4,5]
console.log(rotate(arr1 , 2));
console.log(rotate(arr1 , 4));
console.log(rotate(arr1 , 7));
console.log(rotate(arr1 , 1));

