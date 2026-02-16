
function firstPairSumZero(arr){

    let sumZero = []

    for(let i = 0 ; i<arr.length ; i++){
        for(let j = i+1 ; j<arr.length ; j ++){
            if(arr[i] + arr[j] === 0){
                sumZero.push(arr[i] , arr[j])
                return sumZero
            }
        }
    }
}

console.log(firstPairSumZero([-3 , -2 , -1 , 0 , 1 , 2 , 3]));
console.log(firstPairSumZero([-2 , 0 , 1 , 3]));

console.log("******************************************");


function firstAllSumZero(arr){

    let sumZero = []

    for(let i = 0 ; i<arr.length ; i++){
        for(let j = i+1 ; j<arr.length ; j ++){
            if(arr[i] + arr[j] === 0){
                sumZero.push(arr[i] , arr[j])
            }
        }
    }

    return sumZero
}

console.log(firstAllSumZero([-3 , -2 , -1 , 0 , 1 , 2 , 3]));
console.log(firstAllSumZero([-2 , 0 , 1 , 3]));

console.log("########## P ###########")

function sumPairZero(arr) {

    let result = []
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === 0) {
                result.push([arr[i], arr[j]])
                return result
            }
        }
    } 

    return null
}

console.log(sumPairZero([-3 , -2 , -1 , 0 , 1 , 2 , 3]));
console.log(sumPairZero([-2 , 0 , 1 , 3]));