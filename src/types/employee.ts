export type Department = "IT" | "HR" | "Marketing"

export type EmployeeProp = {
    employeeList: Employee[]
    setEmployeeList: React.Dispatch<React.SetStateAction<Employee[]>>
}

export type EmployeeDetailProp = { employeeList: Employee[] }

export interface Employee {
    id: number;
    name: string;
    email: string;
    age: number;
    department: Department;
    position: string;
    salary: number;
    status: "Active" | "Inactive"
}