import { useNavigate, useParams } from "react-router"
import type { EmployeeDetailProp } from "../types/employee"

export default function EmployeeDetail({employeeList}:EmployeeDetailProp) {
    const { id } = useParams()
    const navigate = useNavigate()
    const employee = employeeList.find(
        (employee) => (employee.id === Number(id))
    )

    if (!employee) {
        return <h2>Employee not found</h2>
    }

    return (
        <>
            <div className="container">
                <h1>{employee.name}</h1>
                <p>Email: {employee.email}</p>
                <p>Age: {employee.age}</p>
                <p>Department: {employee.department}</p>
                <button className="btn btn-secondary" onClick={() => { navigate("/employees") }}>
                    Back to Employees
                </button>
                <button className="btn btn-warning" onClick={()=>{navigate(`/employees/${id}/edit`)}}>
                    Edit
                </button>
            </div>
        </>
    )
}