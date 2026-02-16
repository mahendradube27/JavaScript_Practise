// 2. String = Sequence/combinations of charchters = can declare String in 3 ways
let n1 = 20
// i. By using double quote (" ") - String Literal

let a : string = "Welcome to JS"

// ii. By using Single quote (' ') - String Literal

let ab : string = 'Welcome to JS'

// iii. Backtick or Template literal (` `) - used to insert value of variable inside a String. 
// Used in dataDriven testing to parameterisation of TC's

let n : string = `JoJo`
let st : string = "John"
let st1 : string = `Welcome , ${st}`    // ${variablename} to call another variable
let st2 : string = `Welcome, ${n}`
let st3 : string = `Welcome, ${st} , ${n1}`
console.log(st1);
console.log(st2);
console.log(st3);

let multiLineStr : string  = `This      
is a
Multiline 
String`        //Multiple Line String

console.log(multiLineStr);

// Methods in String

console.log("***************Length*********************");

// 1. Length - Return the number of characters that are available in String.
// syntax :- 
// stringName.length

let str01 = "Hello World "
console.log(str01.length);


console.log("***************charAt*********************");

// 2. charAt(index) - returns character in a specified index in a string
// syntax :- 
// stringName.charAt(index)

console.log(str01.charAt(4));

console.log("***************concat*********************");

// 3. concat(string...) - concating or join 2 or more strings
// syntax :- 
// stringName.concat(string...)

console.log(str01.concat(" " , "JS" , " " , "TS"));
console.log(str01);

console.log("***************includes*********************");

// 4.includes(searchString, position)
// syntax :- 
// stringName.includes(searchString, position)

console.log(str01.includes("ll"));
console.log(str01.includes("ll" , 5));
console.log(str01.includes("w"));
console.log(str01.includes("W" , 5));

console.log("***************startWith*********************");

// 5. startWith(searchString) -  check if string start with specific char or string
// syntax :- 
// stringName.startWith(searchString)

console.log(str01.startsWith("H" , 0));
console.log(str01.startsWith("Hello"));

console.log("***************endsWith*********************");

// 6. endsWith(searchString) -  check if string end with specific char or string
// syntax :- 
// stringName.endsWith(searchString)

let str02 = "This is JS and This is TS"

console.log(str02.endsWith("T" , -2));
console.log(str02.endsWith("S"));

console.log("***************indexOf*********************");

// 7. indexOf(string or character , position) - returns the index of first occurance of a specified value.
// syntax :- 
// stringName.indexOf(string or character , position)

console.log(str02.indexOf("is"));
console.log(str02.indexOf("is" , str02.indexOf("is") + 1));
console.log(str02.indexOf("jdgjgdj"));

console.log("***************lastIndexOf*********************");

// 8. lastIndexOf(string or character , position) - returns the index of last occurance of a specified value.
// syntax :- 
// stringName.lastIndexOf(string or character , position)

console.log(str02.lastIndexOf("TS"));

console.log("***************replace*********************");

// 9. replace(oldstring , newstring)
// syntax :- 
// stringName.replace(oldstring , newstring)

let str03 = "This is a string"
console.log(str03.replace("s" , "p"));

console.log("***************replaceAll*********************");

// 10. replaceAll(oldstring , newstring)
// syntax :- 
// stringName.replace(oldstring , newstring)

console.log(str03.replaceAll("s" , "p"));

console.log("***************slice*********************");

// 11. slice(startIndex , endIndex) - return the portion of an string
//syntax :-
//stringName.slice(startIndex, endIndex)
//startIndex = the position where you want to start a slice
//endIndex(exclusive) = the position where you want to end a slice

console.log(str03.slice(5 , 7));
console.log(str03.slice());
console.log(str03.slice(6 , 2));

console.log("***************subString*********************");

// 12. subString()
//syntax :-
//stringName.subString(startIndex, endIndex)

console.log(str03.substring(5 , 7));
console.log(str03.substring(6 , 2));
console.log(str03.substring(-1));

console.log("***************toLowerCase & toUpperCase*********************");

// 13. toLowerCase()
//syntax :-
//stringName.subString(startIndex, endIndex)

console.log(str03.toLowerCase());

// 14. toUpperCase()
//syntax :-
//stringName.subString(startIndex, endIndex)

console.log(str03.toUpperCase());

console.log("***************Trim*********************");

// 15. trim() - remove white space from begining & ending of string
//syntax :-
//stringName.trim()

let str04 = " This is a string  "

console.log(str04);
console.log(str04.length);
console.log(str04.trim().length);
console.log(str04.trim());

// 16. trimStart() - remove white space from begining & ending of string
//syntax :-
//stringName.trim()

console.log(str04.length);
console.log(str04.trimStart().length);
console.log(str04.trimStart());

// 17. trimEnd() - remove white space from begining & ending of string
//syntax :-
//stringName.trimEnd()

console.log(str04.length);
console.log(str04.trimEnd().length);
console.log(str04.trimEnd());

console.log("***************split*********************");

// 18. split()
//syntax :-
//stringName.split(separator)

console.log(str04.split(" "));
console.log(str04.split("i"));

console.log("***************join*********************");

// 19. join()
//syntax :-
//stringName.join(separator)

let join1 = str04.split(" ")
console.log(join1);

console.log(join1.join("-"));   
console.log(join1.join());   
