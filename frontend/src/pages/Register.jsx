import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            await registerUser(form);

            navigate("/login");
        } catch (err) {
            setErrors(
                err.response?.data?.errors || {
                    general: [
                        err.response?.data?.message || "Registration failed",
                    ],
                },
            );
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                {errors.general?.map((message, i) => (
                    <p className="error" key={i}>
                        {message}
                    </p>
                ))}

                <input
                    name="name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password_confirmation"
                    placeholder="Confirm password"
                    value={form.password_confirmation}
                    onChange={handleChange}
                    required
                />

                {Object.entries(errors)
                    .filter(([key]) => key !== "general")
                    .map(([key, messages]) => (
                        <p className="error" key={key}>
                            {messages.join(", ")}
                        </p>
                    ))}

                <button type="submit">Register</button>

                <p>
                    Already registered?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Register;
