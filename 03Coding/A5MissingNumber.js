// Find Missing Number in Array (1…n)

function missingNumber(arr, n) {

    let expectedSum = (n * (n + 1) / 2)
    let actualSum = arr.reduce((a, b) => a + b, 0)
    return expectedSum - actualSum
}

console.log(missingNumber([1, 2, 3, 5], 5));

console.log("############## P ####################")

function misNum(arr, n) {

    if (n > arr.length+1 || n < arr.length+1) {
        return "Unexpected input"
    }
    else {
        let expectedSum = (n * (n + 1) / 2)
        let actualSum = arr.reduce((a, b) => a + b, 0)
        return expectedSum - actualSum
    }
}

console.log(misNum([1, 2, 3, 4, 5, 7, 8, 9], 9));
console.log(misNum([1, 2, 3, 4, 5, 7, 8, 9], 5));