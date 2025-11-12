var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(code, name) {
        this.empCode = code;
        this.empName = name;
    }
    Employee.prototype.assignDepartment = function (depCode) {
        this.depCode = depCode;
    };
    Employee.prototype.printdetails = function () {
        return "Employee code: ".concat(this.depCode, ",Name: ").concat(this.empName, ", DepartmentCode: ").concat(this.depCode, " ? ").concat(this.depCode, " : \"Not Assigned\" ");
    };
    return Employee;
}());
var SalesEngineer = /** @class */ (function (_super) {
    __extends(SalesEngineer, _super);
    function SalesEngineer(code, name, depCode) {
        var _this = _super.call(this, code, name) || this;
        _this.basesalary = 30000;
        _this.assignDepartment(depCode);
        return _this;
    }
    SalesEngineer.prototype.assignDepartment = function (depCode) {
        this.depCode = depCode;
        console.log("Sales Engineer ".concat(this.empName, " is assigned to Department ").concat(this.depCode));
    };
    SalesEngineer.prototype.CalculateSalary = function (allowances, incentives) {
        return this.basesalary + allowances + incentives;
    };
    return SalesEngineer;
}(Employee));
var EmployeeDriver = /** @class */ (function () {
    function EmployeeDriver() {
        this.employees = [];
    }
    EmployeeDriver.prototype.addEmployees = function () {
        var salesengineer = new SalesEngineer(101, 'Alice', 1);
        this.employees.push(salesengineer);
    };
    EmployeeDriver.prototype.printAllEmployees = function () {
        this.employees.forEach(function (emp) {
            console.log(emp.printdetails());
            console.log(emp.empCode);
            console.log(emp.empName);
            if (emp instanceof SalesEngineer) {
                console.log("Salary of Sales Engineer ".concat(emp.empName, " : ").concat(emp.CalculateSalary(5000, 2000)));
            }
        });
    };
    return EmployeeDriver;
}());
var empDetails = new EmployeeDriver();
empDetails.addEmployees();
empDetails.printAllEmployees();
