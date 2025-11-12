import {Dept} from './Dept';
class Employee{
    empName: string;
    empId:number;
    Department: Dept;
   constructor (empId:number,empName:string,dept:Dept){
        this.empId=empId;
        this.empName=empName;
        this.Department=dept;
   }

}