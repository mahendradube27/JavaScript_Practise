

function sum(a , b){
    return a + b
}

console.log(sum(5 , 5))

function sum1(a){
    return function(b){
        return function(c){
            return a + b + c
        }
    }
}

console.log(sum1(5)(4)(2))


function price(rate){
    return function (price){
        return price - price*rate
    }
}

let discount = price(0.1)
console.log(discount(100))
console.log(discount(200))