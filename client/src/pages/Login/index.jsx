import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/auth";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

/* -----------------------------
   Reusable Input Component
--------------------------------*/
const InputField = ({ label, type, fieldName, value, onChange }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label}
            </label>
            <input
                type={type}
                name={fieldName}
                value={value}
                onChange={onChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder={`Enter your ${label.toLowerCase()}`}
            />
        </div>
    );
};

/* -----------------------------
          LOGIN PAGE
--------------------------------*/
const Login = () => {
    const navigate = useNavigate();

    // ⬇️ Get setUser from AuthContext
    const { setUser } = useContext(AuthContext);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    // Handle input change
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Login Handler
    const handleLogin = async () => {
        const { email, password } = form;

        if (!email || !password) {
            toast.error("All fields are required");
            return;
        }

        try {
            setLoading(true);

            // Call backend API
            const { data } = await api.post("/user/login", form);

            toast.success(data.message);

            // Save user to localStorage
            localStorage.setItem("user", JSON.stringify(data.user));

            // Update global state → instantly updates Navbar
            setUser(data.user);

            // Redirect
            setTimeout(() => navigate("/"), 600);

        } catch (error) {
            toast.error(error?.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">

                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Welcome Back
                </h2>
                <p className="text-center text-gray-500 mb-6">
                    Login to continue
                </p>

                <InputField
                    label="Email"
                    type="email"
                    fieldName="email"
                    value={form.email}
                    onChange={handleChange}
                />

                <InputField
                    label="Password"
                    type="password"
                    fieldName="password"
                    value={form.password}
                    onChange={handleChange}
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className={`w-full text-white font-semibold py-2 rounded-lg shadow transition ${loading
                        ? "bg-indigo-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700"
                        }`}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <div className="text-center mt-4 text-sm text-gray-600">
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-indigo-600 hover:underline font-medium">
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
