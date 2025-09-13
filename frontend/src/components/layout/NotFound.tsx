import { Link } from "react-router"

const NotFound = () => {
    return (
        <main className="content-area" style={{ paddingTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <div className="error-page">
                <h1 className="error-code">404</h1>
                <h2 className="error-message">Page Not Found</h2>
                <p className="error-description">
                    Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/" className="btn btn-primary">Go to Dashboard</Link>
                </div>
            </div>
        </main>
    )
}

export default NotFound