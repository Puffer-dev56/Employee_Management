import { NavLink } from "react-router"

export default function Nav() {
    return (
        <nav className="navbar navbar-expand navbar-dark bg-dark">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">Employees</NavLink>
                <div className="navbar-nav">
                    <NavLink className={({isActive})=>(isActive?"nav-link active":"nav-link")} to="/">Dashboard</NavLink>
                    <NavLink className={({isActive})=>(isActive?"nav-link active":"nav-link")} to="/employees">Employees</NavLink>
                </div>
            </div>
        </nav>
    )
}