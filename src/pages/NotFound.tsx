import { useNavigate } from "react-router";

export default function NotFound() {
    const navigate = useNavigate()
    return (
        <>
            <div className="container text-center mt-5">
                <h1 className="mb-3">404 Page Not Found</h1>
                <button className="btn btn-secondary" onClick={() => { navigate("/") }}>Back to Dashboard</button>
            </div>
        </>
    )
}