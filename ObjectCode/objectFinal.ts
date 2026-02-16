
// Convert Object to Array

const obj = {
  id: 1,
  name: "Alice",
  role: "Admin"
};

// Method A: Get EVERYTHING (Key-Value Pairs)
const entries = Object.entries(obj)
console.log(entries)

// Method B: Get ONLY Keys
const keys = Object.keys(obj)
console.log(keys)

// Method C: Get ONLY Values
const values = Object.values(obj)
console.log(values)


//Convert Array to Object

const entry = [
  ["id", 1],
  ["name", "Alice"],
  ["role", "Admin"]
];

let users = Object.fromEntries(entries)
console.log(users)


// Merge two objects safely

/*
1. The Modern Standard (Shallow Merge)
Use the Spread Operator (...). This creates a new object, leaving the originals untouched.
Safe because: It does not mutate obj1 or obj2. Warning: If you have nested objects (like settings inside user), 
the second object will completely replace the nested object, not merge inside it.
*/

const user = { name: "Alice", settings: { theme: "light" } };
const update = { role: "Admin", settings: { notifications: true } };

// Merge properties into a NEW object
const merged = { ...user, ...update };

console.log(merged);
/* Result:
{
  name: "Alice",
  role: "Admin",
  settings: { notifications: true } // ⚠️ LOST "theme: light"!
}
*/


// Object.freeze vs Object.seal

/*
1. Object.freeze() (Read-Only)
Once frozen, you cannot change anything about the object's properties.
*/

const frozenObj = { name: "Elsa", type: "Ice" };

Object.freeze(frozenObj);

// 1. Try to Modify (Fails)
frozenObj.name = "Anna"; 
console.log(frozenObj.name); // Output: "Elsa"

// 2. Try to Add (Fails)
frozenObj.power = 100;
console.log(frozenObj.power); // Output: undefined

// 3. Try to Delete (Fails)
delete frozenObj.type;
console.log(frozenObj.type); // Output: "Ice"

/*
2. Object.seal() (Fixed Structure, Mutable Values)
The "shape" of the object is locked (no adding/removing keys),
 but the data inside those keys can still be changed.
*/

const sealedObj = { name: "Seal", type: "Animal" };

Object.seal(sealedObj);

// 1. Try to Modify (WORKS!)
sealedObj.name = "Walrus";
console.log(sealedObj.name); // Output: "Walrus" (Changed!)

// 2. Try to Add (Fails)
sealedObj.weight = 500;
console.log(sealedObj.weight); // Output: undefined

// 3. Try to Delete (Fails)
delete sealedObj.type;
console.log(sealedObj.type); // Output: "Animal"