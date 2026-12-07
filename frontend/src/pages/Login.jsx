import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const { login, loading } = useAuth();

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Prevent duplicate API requests
    const isSubmitting = useRef(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (isSubmitting.current || loading) {
            return;
        }

        isSubmitting.current = true;
        setError("");

        try {
            await login({ email, password });

            navigate("/dashboard");
        } catch (err) {
            if (err.response?.status === 429) {
                setError("Too many login attempts. Try again after 1 minute.");
            } else {
                setError(err.response?.data?.message || "Login failed");
            }
        } finally {
            isSubmitting.current = false;
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleLogin} className="auth-card">
                <h2>Task Manager Login</h2>

                {error && <p className="error">{error}</p>}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p>
                    New user? <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
