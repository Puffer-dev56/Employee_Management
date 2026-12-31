import { useParams, useNavigate } from "react-router"
import { useState, type FormEvent } from "react"
import type { EmployeeProp,Department } from "../types/employee"

export default function Edit({employeeList, setEmployeeList}:EmployeeProp) {
    const { id } = useParams()
    const navigate = useNavigate()

    const employee = employeeList.find((employee) => (employee.id === Number(id)))

    //employee input
    const [name, setName] = useState(employee?.name ?? "")
    const [email, setEmail] = useState(employee?.email ?? "")
    const [age, setAge] = useState(String(employee?.age ?? ""))
    const [department, setDepartment] = useState(employee?.department ?? "IT")

    if (!employee) {
        return <h2>Employee not found</h2>
    }

    function UpdateEmployee(e:FormEvent){
        e.preventDefault()
        setEmployeeList(
            employeeList.map((emp)=>(
                emp.id === Number(id)
                ?{
                    ...emp,
                    name:name,
                    email:email,
                    age: Number(age),
                    department:department,
                }
                :emp
            ))
        )
        navigate(`/employees/${id}`)
    }

    return (
        <>
            <div className="container-fluid">
                <form className="d-flex flex-column border rounded p-3 m-5 gap-3" onSubmit={UpdateEmployee}>
                    <h4>Edit Employee</h4>
                    <div>
                        <label htmlFor="Name" className="form-label">Name</label>
                        <input value={name} onChange={(e) => { setName(e.target.value) }} type="text" id="Name" className="form-control rounded-pill" placeholder="Employee name..." />
                    </div>
                    <div>
                        <label htmlFor="Email" className="form-label">Email</label>
                        <input value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" id="Email" className="form-control rounded-pill" placeholder="Employee Email..." />
                    </div>
                    <div>
                        <label htmlFor="Age" className="form-label">Age</label>
                        <input value={age} onChange={(e) => { setAge(e.target.value) }} type="number" id="Age" className="form-control rounded-pill" placeholder="Employee Age..." />
                    </div>
                    <div className="d-flex flex-column gap-2">
                        <div>
                            <label htmlFor="Department" className="form-label">Department</label>
                            <select value={department} onChange={(e) => { setDepartment(e.target.value as Department) }} id="Department" className="form-select rounded-pill">
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Marketing">Marketing</option>
                            </select>
                        </div>
                        <div className="d-flex justify-content-end gap-2">
                            <button type="button" className="btn pt-1 border-2 btn-outline-dark rounded-pill" onClick={() => { navigate(`/employees/${id}`) }}>Cancel</button>
                            <button type="submit" className="btn pt-1 border-2 btn-outline-success rounded-pill" >Update employee</button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}