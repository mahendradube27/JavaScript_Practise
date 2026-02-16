// FizzBuzz problem

function fizzBuzz(n) {

    for (let i = 1; i <= n; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }

        else {
            console.log(i);
        }
    }
}

fizzBuzz(15);

console.log("############## P ################") 

function fuzBuz(n){

    for (let i = 1 ; i<=n ; i++){

        if (i%3 ===0 && i%5=== 0){
            console.log("FizzBuzz")
        }

        else if (i%3 ===0 ){
            console.log("Fizz")
        }

        else if (i%5=== 0){
            console.log("Buzz")
        }

        else{
            console.log("Not FizzBuzz")
        }
    }
}

fuzBuz(15)
