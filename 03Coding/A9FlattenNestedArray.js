// 9. Flatten a Nested Array

function flattenArray(arr) {
    let result = arr.flat(Infinity)
    return result
}

let arr = [1, [2, 3], [4, [5, [6, 7]]]]
console.log(flattenArray(arr));


function flat(arr) {
    let result = arr.reduce((acc, curr) => acc.concat(curr), [])
    return result
}

let arr2 = [1, [2, 3], [4, [5, [6, 7]]]]
console.log(flat(arr2));

console.log("############## P ############")

function flat(arr) {

    let result = arr.flat(Infinity)
    return result
}

let arr1 = [1, [2, 3], [4, [5, [6, 7]]]]
console.log(flat(arr1))