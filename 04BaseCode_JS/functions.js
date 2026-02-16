// Named Function
function add2(a, b) {
    return a + b;
}
console.log(add2(5, 6));
// unnamed
var name2 = function (a, b) {
    return "".concat(a, " ").concat(b);
};
console.log(name2('Mahendra', 'Dube'));
// arrow
var fullname2 = function (a, b) {
    return "".concat(a, " ").concat(b);
};
console.log(fullname2('Mahendra', 'Dube'));
// function constructor
var multiply2 = new Function("a", "b", "return a*b");
console.log(multiply2(5, 5));
//IIFE
console.log((function (a, b) {
    return a / b;
})(10, 5));
// Default and Optional Parameter
function greetings(name, age) {
    if (age !== undefined) {
        return "I am ".concat(name, " and my age is ").concat(age);
    }
    else {
        return "I am ".concat(name);
    }
}
console.log(greetings('Mahendra', 26));
console.log(greetings('Mahendra'));
function greetings2(name, age) {
    if (age === void 0) { age = 20; }
    return "I am ".concat(name, " and my age is ").concat(age);
}
console.log(greetings2('Mahendra', 27));
console.log(greetings2('Mahendra'));
function hello2(name, age) {
    if (age !== undefined) {
        return "I am ".concat(name, " and my age is ").concat(age);
    }
    else {
        return "I am ".concat(name);
    }
}
console.log(hello2('Rahul', 17));
console.log(hello2('Ram'));
