import React, { useState } from "react";
import { apiRequest } from "../api";

function Login({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (isRegister) {
                await apiRequest("/auth/register", {
                    method: "POST",
                    body: JSON.stringify(form)
                });

                alert("Account created! Please login.");
                setIsRegister(false);
                return;
            }

            const data = await apiRequest("/auth/login", {
                method: "POST",
                body: JSON.stringify(form)
            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            onLogin(data.user);

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>IssueTrack</h1>
                <p>Manage your issues in one place.</p>

                <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

                <form onSubmit={handleSubmit}>

                    {isRegister && (
                        <input
                            name="name"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        minLength="8"
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit">
                        {isRegister ? "Register" : "Login"}
                    </button>

                </form>

                <p>
                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <button
                        className="link-button"
                        onClick={() => {
                            setIsRegister(!isRegister);
                            setError("");
                        }}
                    >
                        {isRegister ? "Login" : "Register"}
                    </button>
                </p>

            </div>
        </div>
    );
}

export default Login;