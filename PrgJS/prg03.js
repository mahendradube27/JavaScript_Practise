

let myArray = [10,10,20,20,30,30,40,40,50,50]
let result = myArray.filter((item , index ,arr)=>{
    return arr.indexOf(item)==index
})

console.log(result);