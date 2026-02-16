
// Named Function

function add(a , b) {
    return a + b
}

console.log(add(5 , 6))

// unnamed

let name = function(a , b){
    return `${a} ${b}`
}

console.log(name('Mahendra' , 'Dube'))

// arrow

let fullname = (a , b) => {
    return `${a} ${b}`
}

console.log(fullname('Mahendra' , 'Dube'))

// function constructor

let multiply = new Function ("a" , "b" ,  "return a*b" );
console.log(multiply(5,5));

//IIFE

(function(a ,b){
    console.log(a/b) 
})
(10 , 5);