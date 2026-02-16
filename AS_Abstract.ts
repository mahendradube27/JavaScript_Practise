
abstract class Circle {
    abstract area(): number
    msg(): string {
        return "This is the Abstract Class need to Implment in child class"
    }
}

class Area extends Circle {

    radius: number

    constructor(radius: number) {
        super()
        this.radius = radius
    }
    area(): number {
        return Math.PI * this.radius * this.radius
    }
}

let a = new Area(10)
console.log(a.area())
console.log(a.msg())