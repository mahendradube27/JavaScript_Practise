// Inline Object
var human = {
    name: 'Mahendra',
    age: 26,
    city: 'Pune',
    greet: function () {
        return "Hi My Name is ".concat(this.name, " age ").concat(this.age, " from ").concat(this.city);
    }
};
console.log(human.name);
console.log(human.age);
console.log(human.city);
console.log(human.greet());
for (var key in human) {
    if (typeof human[key] === 'function') {
        console.log(human[key]());
    }
    else {
        console.log(human[key]);
    }
}
console.log("*************************************");
// Constructor Function
function human11(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.greet = function () {
        return "Hi My Name is ".concat(this.name, " age ").concat(this.age, " from ").concat(this.city);
    };
}
var person11 = new human11("Rahul", 24, 'Rahuri');
var person22 = new human11("Ram", 35, 'Ayodhya');
console.log(person11.name);
console.log(person22.name);
for (var key in person11) {
    if (typeof person11[key] === 'function') {
        console.log(person11[key]());
    }
    else {
        console.log(person11[key]);
    }
}
for (var key in person22) {
    if (typeof person22[key] === 'function') {
        console.log(person22[key]());
    }
    else {
        console.log(person22[key]);
    }
}
console.log("*************************************");
// Factory Function
function nameEmp1(name) {
    return {
        name1: name,
        greet: function () {
            return "My name is ".concat(this.name1);
        }
    };
}
var p11 = nameEmp1("Mahi");
var p21 = nameEmp1("Shree");
console.log(p11.name1);
console.log(p11.greet());
console.log(p21.name1);
console.log(p21.greet());
