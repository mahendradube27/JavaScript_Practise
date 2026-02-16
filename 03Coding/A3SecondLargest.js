//Find Second Largest Number

function secondLargest(arr){

    let result = arr.sort((a ,b) => a-b)
    console.log(`Second Largest is ${result[result.length - 2]}`);

}

secondLargest([1,2,3,4,5,6,7,8,9]);
secondLargest([1,2,3,4,5,6,7,88,9]);


function secondLargestsort(arr){

    if (arr.length < 2) return "Array Should have at least 2 elements"

    let uniqueArray = [... new Set(arr)]

    if (uniqueArray.length < 2) return "Array Should have at least 2 unique elements"

    uniqueArray.sort((a ,b) => b-a)
    return uniqueArray[1]

}

console.log(secondLargestsort([10, 20, 4, 8, 99, 50])); // 50
console.log(secondLargestsort([5, 5, 5, 5]));           // "No second largest (all elements equal)"
console.log(secondLargestsort([1, 2, 3, 4, 5]));        // 4

console.log("################# P ##############")

function findSecondLargest(arr) {
  // Initialize two variables to the smallest possible number
  let first = -Infinity;   // will hold the largest number
  let second = -Infinity;  // will hold the second largest number

  // Loop through each number in the array
  for (let num of arr) {

    // Case 1: Found a new largest number
    if (num > first) {
      second = first;  // previous largest becomes second largest
      first = num;     // update largest
    }

    // Case 2: Number is smaller than the largest but greater than second
    else if (num > second && num < first) {
      second = num;    // update second largest
    }
  }

  // If no valid second largest found (e.g., all numbers same)
  if (second === -Infinity) {
    return "Second largest not found";
  }

  // Return the second largest number
  return second;
}

// Test input
let arr = [5, 8, 12, 3, 9];

// Display result
console.log("Second Largest:", findSecondLargest(arr));
