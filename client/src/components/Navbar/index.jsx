import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () => {
    const { user, setUser } = useContext(AuthContext); // ⬅️ GLOBAL USER STATE
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);           // ⬅️ instantly update navbar
        navigate("/login");
    };

    return (
        <header className="w-full bg-white shadow-sm">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">

                    {/* Left Side */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 shadow-md flex items-center justify-center text-white font-bold">
                                TM
                            </div>
                            <span className="font-semibold text-lg text-gray-800">
                                Technical Mickey
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:gap-6">
                        <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
                        <Link to="/about" className="text-gray-600 hover:text-gray-900">About</Link>
                        <Link to="/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
                        <Link to="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-4 relative">

                        {/* User Dropdown */}
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold"
                                >
                                    {user.name.charAt(0).toUpperCase()}
                                </button>

                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-52 bg-white shadow-md rounded-lg py-2 z-50">

                                        <p className="px-4 py-2 text-gray-700 font-medium">
                                            {user.name}
                                        </p>

                                        <Link
                                            to="/profile"
                                            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
                                        >
                                            Profile
                                        </Link>

                                        <Link
                                            to="/create-post"
                                            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
                                        >
                                            Create Post
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden md:inline-block bg-indigo-600 px-4 py-2 text-sm font-medium text-white rounded-md shadow hover:bg-indigo-700"
                            >
                                Login
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                        >
                            {isOpen ? (
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            )}
                        </button>
                    </div>

                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
                <div className="px-2 pt-2 pb-3 space-y-2">

                    <Link to="/" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md">Home</Link>
                    <Link to="/about" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md">About</Link>
                    <Link to="/blog" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md">Blog</Link>
                    <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-md">Contact</Link>

                    {user ? (
                        <div className="bg-gray-100 rounded-md px-3 py-2">
                            <p className="text-gray-800 font-medium">Hi, {user.name}</p>

                            <Link to="/profile" className="block mt-2 text-gray-700 hover:text-black">
                                Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="mt-2 text-red-600 hover:underline"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="block bg-indigo-600 px-3 py-2 text-center text-white rounded-md"
                        >
                            Login
                        </Link>
                    )}

                </div>
            </div>
        </header>
    );
};

export default Navbar;
