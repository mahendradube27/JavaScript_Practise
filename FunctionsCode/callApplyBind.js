
/*
call: “Invokes function immediately with given this.”

apply: “Same as call but accepts arguments as array.”

bind: “Returns a new function with bound this.”

*/

function hi(msg){
    console.log(`Hi ${this.name} ${msg}`)
}

let user = {
    name : "Mahendra",
    age : 26
}

hi.call(user , 'Welcome to JS Call')

hi.apply(user ,["Welcome to the JS Apply"])

let bind1 = hi.bind(user , "Welcome to the JS Bind")
bind1()


function test(age){
   console.log(`Hi ${this.name} age ${age}`)
}

let test2 = {
    name : 'Mahendra Dube'
}
test.call(test2 , 26)
test.apply(test2 , [27])
let b = test.bind(test2 , 25)
b()