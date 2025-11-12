class Employee{
    public empCode:number;
    public empName:string;
    protected depCode: number;
    constructor(code:number,name:string){
        this.empCode=code;
        this.empName=name
    }
    protected assignDepartment(depCode: number): void {
        this.depCode=depCode;
    }
    printdetails():string{
        return `Employee code: ${this.depCode},Name: ${this.empName}, DepartmentCode: ${this.depCode} ? ${this.depCode} : "Not Assigned" `;
    }
}
class SalesEngineer extends Employee{
    private basesalary:number=30000;
    constructor(code:number,name:string,depCode:number){
        super(code,name);
        this.assignDepartment(depCode);
    }
    assignDepartment(depCode: number): void {
        this.depCode=depCode;
        console.log(`Sales Engineer ${this.empName} is assigned to Department ${this.depCode}`)
    }
    CalculateSalary(allowances:number,incentives:number):number{
        return this.basesalary+allowances+incentives;
    }
    
}
class EmployeeDriver{
    private employees: Employee[]=[];
    addEmployees(): void{
        let salesengineer=new SalesEngineer(101,'Alice',1);
        this.employees.push(salesengineer);
    }
    printAllEmployees(): void{
        this.employees.forEach(emp=>{
            console.log(emp.printdetails());
            console.log(emp.empCode);
            console.log(emp.empName);
            if(emp instanceof SalesEngineer){
                console.log(`Salary of Sales Engineer ${emp.empName} : ${emp.CalculateSalary(5000,2000)}`)
            }
        });
    }

}
let empDetails=new EmployeeDriver();
empDetails.addEmployees();
empDetails.printAllEmployees();