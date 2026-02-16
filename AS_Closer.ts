
// A closure is formed when a function remembers and accesses variables from its lexical scope even after the outer function has finished execution. 

function outer() {
    let count = 0

    function inner() {
        count++
        console.log(count)
    }

    return inner
    
}

const closer1 = outer()
closer1()
closer1()
closer1()

const closer2 = outer()
closer2()
closer2()

console.log("****************************")
function bankAccount(){
    let balance = 0 

    return {
        deposit(amount : number){
            balance = balance + amount
        } ,

        getBalance(){
            return balance
        }
    }
}

let b1 = bankAccount()
b1.deposit(100)
console.log(b1.getBalance())

b1.deposit(200)
console.log(b1.getBalance())