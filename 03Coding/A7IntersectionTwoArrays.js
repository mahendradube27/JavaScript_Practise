// Find Intersection of Two Arrays

function intersectionArrays(arr1 ,arr2) {

    let result = arr1.filter(num => arr2.includes(num))
    return result
}

console.log(intersectionArrays([1 ,2 , 3] , [4 ,5, 6 ]));
console.log(intersectionArrays([1 ,2 , 3] , [2,5, 6 ]));
console.log(intersectionArrays([1 , 2 , 3] , [2, 3, 6 ]));

console.log("################### P ####################")

function inter(arr1 ,arr2){

    let result = arr1.filter(num => arr2.includes(num))
    return result
}

console.log(inter([1 ,2 , 3] , [4 ,5, 6 ]));
console.log(inter([1 ,2 , 3] , [2,5, 6 ]));
console.log(inter([1 , 2 , 3] , [2, 3, 6 ]));