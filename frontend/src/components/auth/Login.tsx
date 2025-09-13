import { useState } from "react";
import { Link, useNavigate } from "react-router"
import api from "../../api/api";
import useAuthStore from "../../store/authStore";
import useAlertStore from "../../store/alertStore";
import GoogleLoginBtn from "./GoogleLoginBtn";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [formState, setFormState] = useState({
        email: '',
        password: ''
    });
    const { email, password } = formState;
    const { setUser } = useAuthStore();
    const nav = useNavigate();
    const { addAlert } = useAlertStore();

    //handle change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState({
            ...formState,
            [name]: value
        });
    };

    //handle submit
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', formState);
            setUser(response.data.user);
            addAlert("Login successful!", "success");
            nav('/');
        } catch (error) {
            console.error("Login failed:", error);
            addAlert("Login failed. Please check your credentials.", "error");
        }
    }

    return (
        <main className="content-area" style={{ paddingTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
            <div className="form-container">
                <div className="text-center mb-2">
                    <h1 style={{ color: 'var(--primary-blue)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Study Social</h1>
                    <p style={{ color: 'var(--medium-gray)', marginBottom: '2rem' }}>Connect, collaborate, and succeed together</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type={showPassword ? 'text' : "password"}
                            name="password"
                            value={password}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter your password"
                            required
                        />
                        <input id='showPassword' type="checkbox" checked={showPassword} onClick={() => setShowPassword(!showPassword)} />
                        <label htmlFor="showPassword"> Show Password</label>
                    </div>

                    <div className="form-group">
                        <button type="submit" className="btn btn-primary btn-full">
                            Sign In
                        </button>
                    </div>
                </form>

                <div className="form-group">
                    <GoogleLoginBtn />
                </div>

                <div style={{ borderTop: '1px solid var(--border-gray)', paddingTop: '1.5rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--medium-gray)', marginBottom: '1rem' }}>
                        Don't have an account?
                    </p>
                    <Link to="/auth/register" className="btn btn-secondary btn-full">
                        Create Account
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default Login