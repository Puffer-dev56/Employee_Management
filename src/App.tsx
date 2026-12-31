//Router
import { Routes, Route } from "react-router"

//component
import Nav from "./components/nav"
import EmployeesLayout from "./components/EmployeesLayout"

//Page
import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import EmployeeDetail from "./pages/EmployeeDetail"
import Edit from "./pages/Edit"
import NotFound from "./pages/NotFound"

//Variable
import { useState } from "react"
import { employees } from "./data/employee"
import type { Employee } from "./types/employee"

function App() {
  const [employeeList, setEmployeeList] = useState<Employee[]>(employees)

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route element={<EmployeesLayout />}  >
          <Route path="/employees" element={<Employees employeeList={employeeList} setEmployeeList={setEmployeeList} />} />
          <Route path="/employees/:id" element={<EmployeeDetail employeeList={employeeList} />} />
          <Route path="/employees/:id/edit" element={<Edit employeeList={employeeList} setEmployeeList={setEmployeeList} />} />
        </Route>
        <Route path="*" element={<NotFound />} />

      </Routes>
    </>
  )
}
export default App