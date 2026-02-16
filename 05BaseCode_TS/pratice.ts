
function add(a: number, b: number): number {

    return a + b

}

console.log(add(5, 4))

let person01: { name: string, age: number , salary? : number ,greet : ()=>string} =
{
    name: "Mahendra", 
    age: 26 , 
    greet : function()  {return `Welcome ${this.name} ,  your age is ${this.age}` }
}

for (let key in person01){

    console.log(person01[key])
}

console.log(person01.greet())