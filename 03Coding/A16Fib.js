// Fibonachi Series

function fib(n) {
    
    let series = [0, 1];

    for(let i=2 ; i<n ; i++){
        series[i] = series[i-1] + series[i-2]
    }

    return series.slice(0,n);
}

console.log(fib(10));
console.log(fib(1));
console.log(fib(0));

console.log("############## P ############")

function fibo(n){

    let series = [0,1]

    for(let i=2 ; i<n ; i++){
        series[i] = series[i-1] + series[i-2]
    }

    return series.slice(0,n)
}

console.log(fibo(10));
console.log(fibo(1));
console.log(fibo(0));