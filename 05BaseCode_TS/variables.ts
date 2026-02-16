// Variables - storage - which stores either single or multiple values 

// int i = 10 ; ..... Java
// dataType variable = value ..... Java

/*
 3 Types of variable in TS = 

 var  = in modern JS/TS we do not use this
 let = whenever we know value of variable can be change later 
 const = used to decalre a constant variable = which can not be changed

 syntax for TS = 
 keyword(var/let/const) variablename : datatype(optional) = value

*/
var b : number = 10

let i1 : number = 5
let name1 : String = "Paka"
i1 = 6    // can redeclare
name1 = "Laka"

const j1 : number = 5
// j = 6   // = constant can not redeclare

// local and Global scope

// 1. var
/* 
# Scope= Scope will be Global or functional by default
        inside function if use var scope will be Local
# variable declared using var keyword it can be redeclared and reinitialised
# It is Not mandotory to assign the value of the variable at the time of declartion

*/
console.log("################## var ##################")
var i = "MD"   // Global Variable
console.log(i)
var i = "20" // redeclaration   .... TypeScript dont allowed change in datatype

var k /// undefined
k = 40

function fun(){
    console.log(i)
    var a = 10; //Local Variable
}

//console.log(a) //... Local scope 
fun()

var flag = "JS"

if (true){
    var flag = "TS"
}

console.log(flag)

// # why var now not been use now beacuse its override global variable declare at global level


console.log("################## let ##################")

// 2. let
/* 
 # Scope will be  blocked scope. {.......}
 # reinitialization is allow but redeclartion not allowed.
 # It is  not mandotory to initialize the variable at the time of declartion
*/

let j = 40  // not inside { } - global

console.log("J global = ",j)



if (10>9){
    let j = 100  // inside { } - local
    console.log("J inside Block = ",j)
    
}

console.log("J outside Block = ",j)

let c = 10
c = 20
console.log("c = " + c);
//let c = 10;

console.log("################## const ##################")

// 3. const =  used to declare variable which is constant in nature

/*
  # Scope will be blocked scope.
  # reinitialization and redeclartion not allowed.
  # It is mandotory to initialize the variable at the time of declartion
 */

//const d

const d = 76
//d = 50
//const d = 30
console.log(d)

const f = "Mahedra"
console.log(f);

if (true){
    const f = "Dube"
    console.log(f);
}

console.log(f);

console.log("#####################");

/*
 3 Types of variable in TS = 

 var  = in modern JS/TS we do not use this
 let = whenever we know value of variable can be change later 
 const = used to decalre a constant variable = which can not be changed

 syntax for TS = 
 keyword(var/let/const) variablename : datatype(optional) = value

*/

// 1. var
/* 
# Scope= Scope will be Global or functional by default
        inside function if use var scope will be Local
# variable declared using var keyword it can be redeclared and reinitialised
# It is Not mandotory to assign the value of the variable at the time of declartion

*/

// 2. let
/* 
 # Scope will be global or blocked scope. {.......}
 # reinitialization is allow but redeclartion not allowed.
 # It is  not mandotory to initialize the variable at the time of declartion
*/

// 3. const =  used to declare variable which is constant in nature

/*
  # Scope will be blocked scope.
  # reinitialization and redeclartion not allowed.
  # It is mandotory to initialize the variable at the time of declartion
 */

let m = 40  // not inside { } - global

console.log("m global = ",m)



if (10>9){
    m = 100  // inside { } - local
    console.log("m inside Block = ",m)
    
}

console.log("m outside Block = ",m) // m only reinitialize (not redeclare) in block so value got override

let abc : String = "Mah"
abc = 50 // changed in datatype but it will not stop code to execute unlike Java
console.log(abc);