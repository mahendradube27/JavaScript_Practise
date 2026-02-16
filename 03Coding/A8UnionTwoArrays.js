// Find Union of Two Arrays

function unionArray(arr1 ,arr2) {

    let result = [...new Set([...arr1 , ...arr2])]
    return result

}

console.log(unionArray([1 ,2 , 3] , [4 ,5, 6 ]));
console.log(unionArray([1 ,2 , 3] , [2,5, 6 ]));
console.log(unionArray([1 , 2 , 3] , [2, 3, 6 ]));

console.log("################### P #####################")

function union(arr1 ,arr2){

    let result = arr1.concat(arr2)
    return [...new Set(result)]
}

console.log(union([1 ,2 , 3] , [4 ,5, 6 ]));
console.log(union([1 ,2 , 3] , [2,5, 6 ]));
console.log(union([1 , 2 , 3] , [2, 3, 6 ]));

function union1(arr1 ,arr2){

   let result = [...new Set([...arr1 , ...arr2])]
   return result
}

console.log(union1([1 ,2 , 3] , [4 ,5, 6 ]));
console.log(union1([1 ,2 , 3] , [2,5, 6 ]));
console.log(union1([1 , 2 , 3] , [2, 3, 6 ]));