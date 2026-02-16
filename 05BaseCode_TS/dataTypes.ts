
//Data Types -  It defines what type or kind of data variable is storing

// 1. Premative datatype = A variable which store single value.

/*

1. Number = content int, decimal , float , double, all numeric values
2. String = Sequence of Characters
3. Boolean = true or false
4. Null = Empty or No value
5. Undefined = value is not assigned
6. any
7. union
*/

// 1. number = represent both integer (67 , -90) and floating point values (45.78)
// syntax :- 
// keyword(let/const) variablename : datatype = value

let num : number  = 45.67 ;
let num1 = 20 ;

//num1 = "10"

console.log(num);
console.log( num1);

console.log(typeof num1);

// 2. String = Sequence/combinations of charchters = can decare String in 3 ways

// i. By using double quote (" ") - String Literal

let str : string = "Welcome to JS"

// ii. By using Single quote (' ') - String Literal

let str1 : string = 'Welcome to JS'

// iii. Backtick or Template literal (` `) - used to insert value of variable inside a String. Used in dataDriven testing to parameterisation of TC's

let str3 : string = `JoJo`
let name2 : string = "John"
let greet : string = `Welcome , ${name2}`    // ${variablename} to call another variable
let greet2 : string = `Welcome, ${str3}`
let greet3 : string = `Welcome, ${str3} , ${num1}`
console.log(greet)
console.log(greet2);
console.log(greet3);

let multiLineString : string  = `This      
is a
Multiline 
String`        //Multiple Line String

console.log(multiLineString);

// 3. Boolean - true or false

let isTrue : boolean = true
let isfalse : boolean = false 
console.log(isTrue);
console.log(isfalse);

// 4. Null = intentionals absence of a value

let nullVar : null = null;
console.log(nullVar)


// 5. undefined - declare variable but didnt assigned value

let w : undefined;
console.log(w);

// special datatypes in TS = any, union

// 6. any - any type of data can be assigned

let anyvalue : any = 123
anyvalue = "Any"
anyvalue = true
anyvalue = null
anyvalue = undefined
console.log(anyvalue);

// 7. union - allows variable to holdes multiple dataTypes.

let unionValues : (string | number | boolean) = 123
unionValues = "Mahendra"
unionValues = true
//unionValues = null

console.log(unionValues);

// 2. Non Premative datatype = A variable which store multiple value.

/*

Arrays
Functions
Objects

*/

