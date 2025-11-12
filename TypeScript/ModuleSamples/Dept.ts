export class Dept{
    constructor(public deptid:number,public deptName:string){
     this.deptid=deptid;
     this.deptName=deptName;   
    }
    displayDept(){
        console.log(`Department ID:${this.deptid}, DepartmentName:${this.deptName}}`);
    }
}