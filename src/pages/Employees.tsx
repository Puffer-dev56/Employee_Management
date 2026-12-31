import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import type { Department, Employee, EmployeeProp } from '../types/employee'

export default function Employees({employeeList, setEmployeeList}:EmployeeProp) {
    const [EditID, setEditID] = useState<number | null>(null)

    const [name, setName] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [age, setAge] = useState<number>(0)
    const [department, setDepartment] = useState<Department>("IT")
    const [position, setPosition] = useState<string>("")
    const [salary, setSalary] = useState<number>(0)
    const [status, setStatus] = useState<"Active" | "Inactive">("Active")

    const newID = Math.max(...employeeList.map((employee) => (employee.id)), 0) + 1

    const [nameFill, setNameFill] = useState("")
    const [departmentFill, setDepartmentFill] = useState("All")
    const [statusFill, setStatusFill] = useState("All")
    const fillEmployee = employeeList.filter((employee) => {
        const matchName = employee.name.toLocaleLowerCase().includes(nameFill.toLocaleLowerCase())
        const matchDepartment = departmentFill === "All" || employee.department === departmentFill
        const matchStatus = statusFill === "All" || employee.status === statusFill
        return matchName && matchDepartment && matchStatus
    })

    const [sortOrder, setSortOrder] = useState<"None" | "low" | "high">("None")
    const sortedEmployee = [...fillEmployee].sort((a, b) => {
        if (sortOrder === "low") {
            return a.salary - b.salary
        } else if (sortOrder === "high") {
            return b.salary - a.salary
        }
        return 0
    })

    const [currentPage, setCurrentPage] = useState(1)
    const [itemPerPage, setItemPerPage] = useState(5)
    const totalPages = Math.ceil(sortedEmployee.length / itemPerPage)
    const startIndex = (currentPage - 1) * itemPerPage
    const endIndex = startIndex + itemPerPage
    const currentEmployee = sortedEmployee.slice(
        startIndex, endIndex
    )
    useEffect(() => {
        if (totalPages === 0) {
            setCurrentPage(1)
        } else if (currentPage > totalPages) {
            setCurrentPage(totalPages)
        }
    }, [currentPage, totalPages])

    function AddEmployee(e: FormEvent) {
        e.preventDefault()
        if (!name.trim()) {
            alert("Please enter employee name")
            return
        }
        if (age <= 0) {
            alert("Age must be greater than 0")
            return
        }
        if (salary <= 0) {
            alert("Salary must be greater than 0")
            return
        }
        if (!position.trim()) {
            alert("Please enter employee position")
            return
        }
        const newEmployee = {
            id: newID,
            name: name,
            email: email,
            age: age,
            department: department,
            position: position,
            salary: salary,
            status: status,
        }
        setEmployeeList([...employeeList, newEmployee])
        setName("")
        setEmail("")
        setAge(0)
        setDepartment("IT")
        setPosition("")
        setSalary(0)
        setStatus("Active")
    }

    function Del(id: number) {
        const confrirmDelete = window.confirm("Are you sure you want to delete this employee?")
        if (!confrirmDelete) { return }
        setEmployeeList(employeeList.filter((employee) => (employee.id !== id)))
        if (EditID === id) { cancelEdit() }
    }

    function Edit(employee: Employee) {
        setEditID(employee.id)

        setName(employee.name)
        setEmail(employee.email)
        setAge(employee.age)
        setDepartment(employee.department)
        setPosition(employee.position)
        setSalary(employee.salary)
        setStatus(employee.status)
    }

    function cancelEdit() {
        setEditID(null)

        setName("")
        setEmail("")
        setAge(0)
        setDepartment("IT")
        setPosition("")
        setSalary(0)
        setStatus("Active")
    }

    function UpdateEmployee(e: FormEvent) {
        e.preventDefault()
        if (!name.trim()) {
            alert("Please enter employee name")
            return
        }
        if (age <= 0) {
            alert("Age must be greater than 0")
            return
        }
        if (salary <= 0) {
            alert("Salary must be greater than 0")
            return
        }
        if (!position.trim()) {
            alert("Please enter employee position")
            return
        }
        setEmployeeList(employeeList.map((employee) => (
            employee.id === EditID
                ? {
                    ...employee,
                    name: name,
                    email: email,
                    age: age,
                    department: department,
                    position: position,
                    salary: salary,
                    status: status,
                } : employee
        )))
        setEditID(null)
        setName("")
        setEmail("")
        setAge(0)
        setDepartment("IT")
        setPosition("")
        setSalary(0)
        setStatus("Active")
    }

    function changePage(page: number) {
        if (page < 1 || page > totalPages) {
            return
        }
        setCurrentPage(page)
    }

    return (
        <>
            <div className='row container-fluid'>
                <div className='container-fluid col-4'>
                    <form className='border rounded p-3 d-flex flex-column gap-3' onSubmit={EditID !== null ? UpdateEmployee : AddEmployee}>

                        <h3>{EditID !== null ? "Edit" : "Add New"} Employee</h3>

                        <div>
                            <label className='form-label' htmlFor="Name">Name</label>
                            <input className='form-control' value={name} onChange={(e) => { setName(e.target.value) }} type="text" id="Name" />
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Email">Email</label>
                            <input className='form-control' value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" id="Email" />
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Age">Age</label>
                            <input className='form-control' value={age} onChange={(e) => { setAge(Number(e.target.value)) }} type="number" id="Age" />
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Salary">Salary</label>
                            <input className='form-control' value={salary} onChange={(e) => { setSalary(Number(e.target.value)) }} type="number" id="Salary" />
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Department">Department</label>
                            <select className='form-select' value={department} id="Department" onChange={(e) => setDepartment(e.target.value as Department)}>
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Marketing">Marketing</option>
                            </select>
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Position">Position</label>
                            <input className='form-control' value={position} onChange={(e) => { setPosition(e.target.value) }} type="text" id="Position" />
                        </div>
                        <div>
                            <label className='form-label' htmlFor="Status">Status</label>
                            <select className='form-select' value={status} id="Status" onChange={(e) => { setStatus(e.target.value as "Active" | "Inactive") }}>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                        <div className='container-fluid d-flex gap-2 justify-content-center'>
                            <button type='submit' className='btn btn-primary px-4'>{EditID !== null ? "Update" : "Save"}</button>
                            {EditID !== null && (
                                <button className='btn btn-danger px-4' type="button" onClick={cancelEdit}>Cancel</button>
                            )}
                        </div>
                    </form>
                </div>

                <div className='container-fluid col-8'>
                    <div>
                        <form className='d-flex flex-column gap-2'>
                            <div className='input-group'>
                                <label className='input-group-text' htmlFor="Search">Search</label>
                                <input className='form-control' value={nameFill} onChange={(e) => { setNameFill(e.target.value); setCurrentPage(1) }} type="text" id='Search' placeholder='Search by employee name...' />
                            </div>
                            <div className='d-flex gap-2'>
                                <div className='input-group'>
                                    <label className='input-group-text' htmlFor="DepartmentFill">Department</label>
                                    <select className='form-select' value={departmentFill} id="DepartmentFill" onChange={(e) => {
                                        setDepartmentFill(e.target.value)
                                        setCurrentPage(1)
                                    }}>
                                        <option value="All">Select</option>
                                        <option value="IT">IT</option>
                                        <option value="HR">HR</option>
                                        <option value="Marketing">Marketing</option>
                                    </select>
                                </div>
                                <div className='input-group'>
                                    <label className='input-group-text' htmlFor="StatusFill">Status</label>
                                    <select className='form-select' value={statusFill} id="StatusFill" onChange={(e) => {
                                        setStatusFill(e.target.value)
                                        setCurrentPage(1)
                                    }}>
                                        <option value="All">Select</option>
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                                <div className='input-group'>
                                    <label className='input-group-text' htmlFor="SalaryFill">Salary</label>
                                    <select className='form-select' value={sortOrder} id="SalaryFill" onChange={(e) => {
                                        setSortOrder(e.target.value as "None" | "low" | "high")
                                        setCurrentPage(1)
                                    }}>
                                        <option value="None">None</option>
                                        <option value="low">Low to High</option>
                                        <option value="high">High to Low</option>
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div className='d-flex justify-content-between align-items-center'>
                        <h3 className='mt-2'>Employees : {sortedEmployee.length}</h3>
                        <div className='d-flex gap-2'>
                            <div>
                                <div className='input-group'>
                                    <label htmlFor="pageItem" className='input-group-text'>Item</label>
                                    <select
                                        className='form-select'
                                        id='pageItem'
                                        value={itemPerPage}
                                        onChange={(e) => {
                                            setItemPerPage(Number(e.target.value))
                                            setCurrentPage(1)
                                        }}>
                                        <option value="5">5</option>
                                        <option value="10">10</option>
                                        <option value="15">15</option>
                                        <option value="20">20</option>
                                    </select>
                                </div>
                            </div>
                            <div className='btn-group'>
                                <button className='btn btn-primary' onClick={() => { changePage(currentPage - 1) }} disabled={currentPage === 1}>&lt;</button>
                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button className='btn btn-primary' key={index} onClick={() => changePage(index + 1)} disabled={currentPage === (index + 1)}>{index + 1}</button>
                                ))}
                                <button className='btn btn-primary' onClick={() => { changePage(currentPage + 1) }} disabled={currentPage === totalPages || totalPages === 0}>&gt;</button>
                            </div>
                        </div>
                    </div>
                    <div className='d-flex flex-column'>
                        {currentEmployee.length === 0 ? (
                            <p className='align-self-center'>No employees found.</p>
                        ) : (
                            currentEmployee.map((employee) => (
                                <div key={employee.id} className='border rounded mb-3 p-2'>
                                    <p>Name: {employee.name}</p>
                                    <p>Email: {employee.email}</p>
                                    <p>Department: {employee.department}</p>
                                    <p>Salary: {employee.salary}</p>
                                    <div className='d-flex gap-2'>
                                        <Link className='btn btn-primary text-decoration-none' to={`/employees/${employee.id}`}>View</Link>
                                        <button onClick={() => Del(employee.id)} className='btn btn-danger'>Delete</button>
                                        <button onClick={() => Edit(employee)} className='btn btn-warning'>Edit</button>
                                    </div>
                                </div>
                            ))
                        )
                        }
                    </div>
                </div >
            </div>
        </>
    )
}