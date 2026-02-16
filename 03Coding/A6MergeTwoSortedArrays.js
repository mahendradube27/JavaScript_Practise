// Merge Two Sorted Arrays

function mergedSortedArray(arr1, arr2) {

    let result = arr1.concat(arr2)
    let sortedArray = result.sort((a, b) => a - b)
    return sortedArray
}

console.log(mergedSortedArray([1, 5, 7], [2, 4, 8]));
console.log(mergedSortedArray([111, 333, 555], [2222, 444, 88]));




function test() {

    let arr1 = [1, 4, 5, 2, 8]
    let arr2 = [9, 0, 6]

    //let merged = [...arr1 , ...arr2]
    let merged = arr1.concat(arr2)

    for (let i = 0; i < merged.length; i++) {
        for (let j = i + 1; j < merged.length; j++) {

            if (merged[i] > merged[j]) {
                let temp = merged[i]
                merged[i] = merged[j]
                merged[j] = temp
            }

        }
    }
    return merged

}

console.log(test())

