// Opeartors - 

// 1.Arthematic Operators - 
// 2. Comparison OP - 
// 3. Logical OP - 
// 4. Assignment OP - 

console.log('*******************Arthematic OP***********************************')

// # Arthematic Operators - used to perform mathematical operators.
// 1. Addition - +
// 2. Substraction -  - 
// 3. Multiplication - *
// 4. Division = /
// 5. Modulus = %
// 6. Exponential = **
// 7. Increment  = ++
// 8. Decrement = --

let a = 10
let b = 20
let c = 3

console.log(a + b)                   // Addition
console.log("Hellow" + " World")     // Concatination of String
console.log(a - b)                   // Substraction
console.log(a * b)                   // Multiplication
console.log(a / c)                   // Division
console.log(a % c)                   // Modulus =  gives remainder after division
console.log (a ** c)                 // Exponential  = gives power value for Ex. if 10 ** 3 output will be 10*10*10

// ++ = Increment OP
// 1. Pre Increment = ++a = Action will be perform after value increment

console.log(++c)   // 3+1 = 4

// 2. Post Increment = a++ = Action will be perform first and then value will be increament

console.log(b++)   // 20

//  Decrement = --

// 1. Pre Decrement = --a = Action will be perform after value Decrement

console.log(--c)   // 4-1 = 4

// 2. Post Decrement = a-- = Action will be perform first and then value will be Decrement

console.log(b--)   // 21
console.log('*******************Compariosn OP***********************************')


// # Compariosn Operator - compare values and return result as a form of boolean
// 1. Equal to - ==     check if both values are equal
// 2. Not Equal to - !=  check if both values not equal 
// 3. Greator than - >   check if first value greater than second
// 4. Less than - <      check if first value less than second
// 5. Greator than or equal to - >=
// 6. Less than or equal to - <=
// 7. Strict equal to - ===
// 8. Strict not equal to - !==

let e = 20  //number
let f = 20  //number
let g = '20' // String

console.log(e == f) // Equal to - verify only value not datatype
console.log(e == g) // Equal to
console.log(e === g) // Strict Equal to - verify value along with datatype

console.log('******************************************************')

console.log(e != f) //  not Equal to - verify only value not datatype
console.log(e != g) //  not Equal to
console.log(e !== g) // Strict not Equal to - verify value along with datatype

console.log('******************************************************')

console.log(b>a)     // Greator than - >
console.log(b<a)    // Less than - <
console.log(e>=f)   // Greator than or equal to - >=
console.log(e<=f)  // Less than or equal to - <=

console.log('************************Logical OP**************************')

// Logical Operator - try to compare the expressions or conditions - evaluate Boolean Expression
// 1. AND - && = Both condition true it will return true value.

// true && true = true
// true && false = false
// false && true = false
// false && false = false

console.log((10>5) && (7>8))
console.log((10>5) && (7<8))

// 2. OR - || = Any one condition true it will return true value.

// true && true = true
// true && false = true
// false && true = true
// false && false = false

console.log((10>5) || (7>8))
console.log((10<5) || (7>8))

// 3. NOT - ! = negate/Reverse boolean value
// !true = false
// !false = true

console.log(!(10>9))
console.log(!(10<9))

console.log('************************Assignment OP**************************')

// Assignment OP
// 1. = - Assignment(=)
let k=10
console.log(k)

// += , -= , *= , /= , %=

k += 5 // k = k+5 = 15
console.log("k = k+5 is " + k)

k -= 5 // k = k-5 = 10
console.log("k = k-5 is " + k)

k *= 5 // k = k*5 = 10*5 = 50
console.log("k = k*5 is " + k)

k /= 5 // k = k/5 = 50*5 = 10
console.log("k = k/5 is " + k)

k %= 5 // k = k%5 = 5=10%5 = 0
console.log("k = k%5 is " + k)



