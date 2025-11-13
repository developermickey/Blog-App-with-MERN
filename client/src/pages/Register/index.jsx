import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/auth";
import { toast } from "react-toastify";

/* -----------------------------
   Reusable Input Field Component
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
          MAIN COMPONENT
--------------------------------*/
const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async () => {
        const { name, email, password } = form;

        if (!name || !email || !password) {
            toast.error("All fields are required");
            return;
        }

        try {
            setLoading(true);
            const { data } = await api.post("/user/register", form);

            toast.success(data.message);

            setTimeout(() => navigate("/login"), 800);
        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">

                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Create Account
                </h2>
                <p className="text-center text-gray-500 mb-6">
                    Join our developer community
                </p>

                <InputField
                    label="Full Name"
                    type="text"
                    fieldName="name"
                    value={form.name}
                    onChange={handleChange}
                />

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
                    onClick={handleRegister}
                    disabled={loading}
                    className={`w-full text-white font-semibold py-2 rounded-lg shadow transition 
                        ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <div className="text-center mt-4 text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link to="/login" className="text-indigo-600 hover:underline font-medium">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
