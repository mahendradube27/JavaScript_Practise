

function bankAcc(){
    let balance = 0

    return {
        deposit(num){
            balance = balance + num
        },

        getBalance(){
            return balance
        }

    }
}

let amount = bankAcc()
amount.deposit(1000)
console.log(amount.getBalance())
amount.deposit(1000)
amount.deposit(1000)
console.log(amount.getBalance())

let amount2 = bankAcc()
amount2.deposit(1500)
console.log(amount2.getBalance())


function outer(){
    let count = 0

    return function inner(){
        count++
        console.log(count)
    }

   
}

let out = outer()
out()
out()


console.log("******************************")
// closer inside loop problem

/*

“var has function scope, not block scope.
The setTimeout callback forms a closure over the same i variable.
By the time the callbacks execute, the loop has completed and i is 3.”


*/


for(var i = 0 ; i < 3 ; i++){
    setTimeout(()=>{
        console.log(i)
    } , 1000)
}

//“let is block-scoped, so each iteration gets a new i value.”

for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}


/*
“Lexical scope means that a function can access variables from its 
parent scope based on where the function is defined, 
not where it is called.”

*/

function outer() {
  let name = "Mahendra";

  function inner() {
    console.log(name);
  }

  inner();
}

outer();
