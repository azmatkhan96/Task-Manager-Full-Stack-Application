import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/dashboard" className="logo">
                Task Manager
            </Link>

            <div className="nav-links">
                <span>{user?.name}</span>

                {isAdmin && <span className="role-badge">Admin</span>}

                <button onClick={handleLogout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;
