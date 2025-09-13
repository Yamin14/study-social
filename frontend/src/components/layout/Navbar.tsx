import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import useAuthStore from "../../store/authStore";
import useAlertStore from "../../store/alertStore";
import api from "../../api/api";
import Spinner from "./Spinner";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { user } = useAuthStore();
    const nav = useNavigate();

    //handle logout
    const { logout } = useAuthStore();
    const { addAlert } = useAlertStore();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        try {
            const res = await api.post('/auth/logout');
            logout();
            addAlert(res.data.message, "success");
            setMenuOpen(false);    
        } catch (error) {
            addAlert("Logout failed", "error");
            return;
        } finally {
            setLoading(false);
        }
    };

    //return
    if (loading) {
        return <Spinner />
    }

    return (
        <>
            {/* Header */}
            <header className="header">
                <nav className="navbar">
                    <div className="navbar-left">
                        <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}>
                            {!menuOpen
                                ? (<div className="hamburger-icon">
                                    <div className="hamburger-line"></div>
                                    <div className="hamburger-line"></div>
                                    <div className="hamburger-line"></div>
                                </div>)
                                : (<div className="hamburger-icon">
                                    <i className="fa-solid fa-x" />
                                </div>)}
                        </button>

                        <img src={user.avatar} onClick={() => nav(`/profiles/${user._id}`)} alt="Profile" className="profile-image" />
                    </div>

                    <div className="navbar-right">
                        <div className="nav-buttons">
                            <NavLink to="/"
                                className={({ isActive }) => isActive ? 'nav-btn active' : 'nav-btn'}>Feed</NavLink>
                            <NavLink to='/connections'
                                className={({ isActive }) => isActive ? 'nav-btn active' : 'nav-btn'}>Connections</NavLink>
                            <NavLink to="/find-people"
                                className={({ isActive }) => isActive ? 'nav-btn active' : 'nav-btn'}>Find People</NavLink>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Hamburger Menu (Open) */}
            {menuOpen && (
                <>
                    <div className="menu-overlay active" onClick={() => setMenuOpen(false)}></div>
                    <nav className="hamburger-menu open">
                        <ul className="menu-items">
                        <li className="menu-item">
                                <h4 className="text-center">{user.name}</h4>
                            </li>
                            <li className="menu-item">
                                <Link to={`/profiles/${user._id}`} className="menu-link">My Profile</Link>
                            </li>
                            <li className="menu-item">
                                <Link to="#" className="menu-link">About</Link>
                            </li>
                            <li className="menu-item">
                                <Link to="#" className="menu-link">Settings</Link>
                            </li>
                        </ul>
                        <div className="menu-footer">
                            <button className="logout-btn" onClick={handleLogout}>Logout</button>
                        </div>
                    </nav>
                </>)}

            {/* Bottom Navigation (Mobile Only) */}
            <nav className="bottom-nav">
                <NavLink to="/"
                    className={({ isActive }) => isActive ? 'bottom-nav-btn active' : 'bottom-nav-btn'}>
                    <i className="fas fa-home" />
                    <span>Feed</span>
                </NavLink>
                <NavLink to='/connections'
                    className={({ isActive }) => isActive ? 'bottom-nav-btn active' : 'bottom-nav-btn'}>
                    <i className="fas fa-user-friends" />
                    <span>Connections</span>
                </NavLink>
                <NavLink to="/find-people"
                    className={({ isActive }) => isActive ? 'bottom-nav-btn active' : 'bottom-nav-btn'}>
                    <i className="fas fa-user-plus" />
                    <span>Find People</span>
                </NavLink>
            </nav >
        </>
    )
}

export default Navbar