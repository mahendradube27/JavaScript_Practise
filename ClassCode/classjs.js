

class Employee{

    #salary

    static companyName = "TechCorp"

    constructor(name , salary){
       this.name = name
       this.#salary = salary
    }

    get salary(){
        return `$${this.#salary}`
    }

    set salary(value){
        if(value > 0){
            this.#salary = value
        }
        else{
            console.error("Salary must be positive number.")
        }
    }

    introduce(){
        return `Hi, I am ${this.name}`
    }
}

class Manager extends Employee {

    constructor(name , salary ,department){
        super(name ,salary)
        this.department = department
    }


    introduce(){
        let i = super.introduce()
        return `${i} from ${this.department} department`
    }
}

let emp = new Employee('Mahendra' , 40000)
console.log(emp.salary)

emp.salary = -500;

console.log(Employee.companyName)

let mgr = new Manager("Rahul" , 50000 , "IT")

console.log(mgr.introduce())