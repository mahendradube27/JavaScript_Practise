class Employee1 {
  // Private backing field
  private _salary: number;
  public name: string;

  static companyName: string = "TechCorp";

  constructor(name: string, salary: number) {
    this.name = name;
    this._salary = salary;
  }

  // Getter
  get salary(): string {
    return `$${this._salary}`;
  }

  // Setter
  set salary(value: number) {
    if (value > 0) {
      this._salary = value;
    } else {
      console.error("Salary must be a positive number.");
    }
  }

  introduce(): string {
    return `Hi, I am ${this.name}`;
  }
}

class Manager1 extends Employee1 {
  public department: string;

  constructor(name: string, salary: number, department: string) {
    super(name, salary);
    this.department = department;
  }

  // Method overriding
  introduce(): string {
    return `Hi, I am ${this.name} from ${this.department} department`;
  }
}

let emp1 = new Employee1("Mahendra", 40000);
console.log(emp1.salary); // $40000

emp1.salary = -500; // Error message

console.log(Employee1.companyName); // TechCorp

let mgr1 = new Manager1("Rahul", 50000, "IT");
console.log(mgr1.introduce());
// Hi, I am Rahul from IT department
