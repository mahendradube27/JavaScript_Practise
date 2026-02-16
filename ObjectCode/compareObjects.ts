
const obj1 = { name: "Alice" };
const obj2 = { name: "Alice" };

console.log(obj1 === obj2); // FALSE
// Even though they look identical, they live in different places in memory.

/*
The "Quick Hack": JSON.stringify()
The easiest way to check if two simple objects have the same data is to convert them to strings and compare the strings.
*/

let result = JSON.stringify(obj1)===JSON.stringify(obj2)
console.log(result)

/*
The Industry Standard: Lodash (_.isEqual)
In a real job, do not write your own deep equal function. 
It is error-prone. Use Lodash. It handles circular references, Dates, Sets, Maps, and odd edge cases perfectly.
*/