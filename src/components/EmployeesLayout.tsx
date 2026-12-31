import { Outlet } from "react-router";
export default function EmployeesLayout() {
    return (
        <>
            <div className="container-fluid">
                <div className="d-flex flex-column mt-3 text-center">
                    <h2>Employee Management <hr /></h2>
                </div>
                <Outlet />
            </div>
        </>
    )
}