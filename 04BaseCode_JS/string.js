// 2. String = Sequence/combinations of charchters = can decare String in 3 ways
let n1 = 20
// i. By using double quote (" ") - String Literal

let a  = "Welcome to JS"

// ii. By using Single quote (' ') - String Literal

let ab = 'Welcome to JS'

// iii. Backtick or Template literal (` `) - used to insert value of variable inside a String. 
// Used in dataDriven testing to parameterisation of TC's

let n  = `JoJo`
let st  = "John"
let st1  = `Welcome , ${st}`    // ${variablename} to call another variable
let st2  = `Welcome, ${n}`
let st3 = `Welcome, ${st} , ${n1}`
console.log(st1);
console.log(st2);
console.log(st3);

let multiLineStr  = `This      
is a
Multiline 
String`        //Multiple Line String

console.log(multiLineStr);

// Methods in String

console.log("***************Length*********************");

// 1. length - Return the number of characters that are available in String. = length is a property not method = return number
// syntax :- 
// stringName.length

let str1 = "This is a string" 
console.log(str1.length);


console.log("***************charAt*********************");

// 2. charAt(index) - returns character at the specified index in a string = return char
// syntax :- 
// stringName.charAt(index)

console.log(str1.charAt(0));

console.log("***************concat*********************");

// 3. concat(string...) - concating or join 2 or more strings = return string
// syntax :- 
// stringName.concat(string1 , string2 , string3...)

console.log(str1.concat(" " , "In", " " ,"JS" , " " , "TS"));
console.log(str1);

console.log("***************includes*********************");

// 4.includes(searchString, position) = verify searchString available in original string or not = return boolean
// syntax :- 
// stringName.includes(searchString, position)

let str2 = "Hello World"

console.log(str2.includes("World"));
console.log(str2.includes("ll" , 5));
console.log(str2.includes("w"));
console.log(str2.includes("W" , 5));

console.log("***************startWith*********************");

// 5. startWith(searchString) -  check if string start with specific char or string
// syntax :- 
// stringName.startWith(searchString)

console.log(str1.startsWith("H" , 0));
console.log(str1.startsWith("Hello"));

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

// 12. subString(startIndex, endIndex)
//syntax :-
//stringName.subString(startIndex, endIndex)

let price = "$1234567890"
console.log(price.substring(5 , 7));
console.log(price.substring(6 , 2));
console.log(price.substring(-1));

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

console.log("***************Trim Start*********************");

// 16. trimStart() - remove white space from begining of string
//syntax :-
//stringName.trim()

console.log(str04.length);
console.log(str04.trimStart().length);
console.log(str04.trimStart());

console.log("***************Trim End*********************");

// 17. trimEnd() - remove white space from ending of string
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
console.log(str04.split());
console.log(str04.split(" ")[1]);

let str4 = "mahendradube7@gmail.com"
console.log(str4.split("@"));
console.log(str4.split("@")[0]);

let str5 = "mahendradube7@gmail.com?page=2&id=2"
console.log(str5.split("?")[1].split("&"));

console.log("***************join*********************");

// 19. join()
//syntax :-
//stringName.join(separator)

let join1 = str04.split(" ")
console.log(join1);

console.log(join1.join("-"));   

