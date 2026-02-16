

function findDuplicate(arr){
     
    let result = []

    for(let i= 0 ; i<arr.length ; i++){
        for(let j = i+1 ; j<arr.length ; j++){
            if(arr[i]===arr[j]){
                result.push(arr[i])
            }
        }
    }
    return result
}

console.log(findDuplicate([1,2,3,4,2]))

function findDupBetter(arr){

    let count = {}
    let result = []

    for(let num of arr){
        count[num] = (count[num] || 0) + 1
    }

    for (let key in count){
        if(count[key] > 1){
            result.push(Number(key))
        }
    }

    return result
}

console.log(findDupBetter([1 ,2 ,3 , 4, 1 , 4 ,4 , 1 ,3]))