function add(a, b) {
    return a + b;
}
console.log(add(5, 4));
var person01 = {
    name: "Mahendra",
    age: 26,
    greet: function () { return "Welcome ".concat(this.name, " ,  your age is ").concat(this.age); }
};
for (var key in person01) {
    console.log(person01[key]);
}
console.log(person01.greet());
