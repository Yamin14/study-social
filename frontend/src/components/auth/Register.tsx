import { Link, useNavigate } from "react-router"
import GoogleLoginBtn from "./GoogleLoginBtn"
import { useState } from "react";
import useAuthStore from "../../store/authStore";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const { name, email, password, confirmPassword } = formState;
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

        //verify passwords match and meet criteria
        if (password !== confirmPassword) {
            addAlert("Passwords do not match", "error");
            return;
        }

        if (password.length < 6) {
            addAlert("Password must be at least 6 characters", "error");
            return;
        }
        
        // Submit registration
        try {
            const formData = { name, email, password }
            const response = await api.post('/auth/register', formData);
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
                    <p style={{ color: 'var(--medium-gray)', marginBottom: '2rem' }}>Join our community of learners</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-input"
                            onChange={handleChange}
                            value={name}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-input"
                            onChange={handleChange}
                            value={email}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-input"
                            onChange={handleChange}
                            value={password}
                            placeholder="Create a password"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-input"
                            onChange={handleChange}
                            value={confirmPassword}
                            placeholder="Confirm your password"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <button type="submit" className="btn btn-primary btn-full">
                            Create Account
                        </button>
                    </div>
                </form>

                <div className="form-group">
                    <GoogleLoginBtn />
                </div>

                <div style={{ borderTop: '1px solid var(--border-gray)', paddingTop: '1.5rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--medium-gray)', marginBottom: '1rem' }}>
                        Already have an account?
                    </p>
                    <Link to="/auth/login" className="btn btn-secondary btn-full">
                        Sign In
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default Register