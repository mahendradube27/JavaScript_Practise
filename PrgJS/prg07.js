// find factorial of user input number

function factorial(number) {

    if (number < 0) {

        console.log('Error!Factorial for Negative Number does not Exist');
    }

    else if (number === 0) {
        console.log('The Factorial is 1.');
    }

    else {
        let fact = 1
        for (let i = 1; i <= number; i++) {
            fact *= i
        }

        return fact
    }


}

console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(-1));