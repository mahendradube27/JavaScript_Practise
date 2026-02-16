

function pratise(arr){
      
    let curlen = 1
    let maxlen = 1

    arr.sort((a , b)=>a -b)

    for(let i = 0 ; i < arr.length ; i++){

        if(arr[i] === arr[i - 1]){
            continue
        }

        if(arr[i] === arr[i - 1] + 1){
            curlen++
        }

        maxlen = Math.max(curlen , maxlen)

    }
   
    return maxlen

}


console.log(pratise([100, 4, 200, 1 , 3 ,3, 2 ,5 ,5 ,5]))
