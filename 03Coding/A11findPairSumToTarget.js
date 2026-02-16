// Find All Pairs That Sum to Target

function findPairSumToTarget(arr, target) {

    let result = []

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {

            if (arr[i] + arr[j] === target) {
                result.push([arr[i], arr[j]])
            }
        }
    }

    return result
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(findPairSumToTarget(arr, 10));


console.log("########## P ###########")

function sumPair(arr, n) {

    let result = []
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {

            if (arr[i] + arr[j] === n) {

                result.push[[arr[i], arr[j]]]

            }
        }
    }

    return result
}

let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(findPairSumToTarget(arr1, 10));