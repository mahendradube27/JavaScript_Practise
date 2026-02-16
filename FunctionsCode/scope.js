
//Lexical scope

function parent() {
  let a = 10;

  function child() {
    console.log(a);
  }

  child();
}
parent();

// normal scope

let globalVar = "I am global";

function test() {
  let localVar = "I am local";
  console.log(globalVar);
  console.log(localVar)
}

test();
// console.log(localVar); ❌ Error
