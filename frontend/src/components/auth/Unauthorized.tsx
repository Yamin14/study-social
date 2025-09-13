import { Link } from "react-router"

const Unauthorized = () => {
    return (
        <main className="content-area" style={{ paddingTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <div className="error-page">
                <h1 className="error-code">401</h1>
                <h2 className="error-message">Access Denied</h2>
                <p className="error-description">
                    You don't have permission to access this page. Please log in with the appropriate credentials or contact support if you believe this is an error.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/auth/login" className="btn btn-primary">Sign In</Link>
                    <Link to="javascript:history.back()" className="btn btn-secondary">Go Back</Link>
                </div>
            </div>
        </main>
    )
}

export default Unauthorized