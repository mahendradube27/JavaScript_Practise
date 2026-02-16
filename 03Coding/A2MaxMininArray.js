// Find Maximum and Minimum in Array

function findMaxMin(arr){

    let max = Math.max(...arr)
    let min = Math.min(...arr)
    return {max, min}
}

console.log(findMaxMin([1,2,3,4,5]));

console.log("******************************************");    
// Find Maximum and Minimum in Array using for loop

function findMaxMinLoop(arr){

    let max = arr[0]
    let min = arr[0]

    for(let i=1 ; i<arr.length ; i++){

        if (arr[i] > max){
            max = arr[i] 
        }

        if (arr[i] < min){
            min = arr[i] 
        }
    }

    return {max , min}
}

console.log(findMaxMinLoop([1,2,3,4,5]));


console.log("############ P ############")

function minMax(arr){

    max = Math.max(...arr)
    min = Math.min(...arr)
    return {max , min}
}

console.log(minMax([1,2,3,4,5]));

function minMax1(arr){

    let max = arr[0]
    let min = arr[0]

    for(let i=0 ; i<=arr.length-1 ;i++){

        if(arr[i]>max){
            max = arr[i]
        }

        if(arr[i]<min){
            min = arr[i]
        }
    }

    return {max , min}
}

console.log(minMax1([1,2,3,4,5]));

function minMax2(arr){

    let result = arr.sort((a,b)=>a-b)
    let min = result[0]
    let max = result[result.length-1]
    return {max , min}
}

console.log(minMax2([1,2,3,4,5]));