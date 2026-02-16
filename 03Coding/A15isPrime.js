

function isPrime(n){

    if(n <=1) return false;

    for(let i=2 ; i<=Math.sqrt(n) ; i++){
        if(n % i === 0){
            return false;
        }
    }

    return true;
}

console.log(isPrime(11));
console.log(isPrime(4));    


console.log("******************************************");  

function isPrime2(n){

    if(n <=1) return false;

    for(let i=2 ; i<n ; i++){
        if(n % i === 0){
            return false;
        }
    }

    return true;
}

console.log(isPrime2(11));
console.log(isPrime2(4));  
console.log(isPrime2(1)); 
console.log(isPrime2(17)); 

console.log("############# P ################")

function prime(n){

    if (n<=1) return false

    for(let i=2 ; i<n ; i++){

        if(n%i===0){
            return false
        }
    }
    return true
}

console.log(prime(11));
console.log(prime(4));  
console.log(prime(1)); 
console.log(prime(17)); 