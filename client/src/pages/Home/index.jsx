import React from "react";

// Modern Blog Homepage Layout
// Sections: Hero, Categories, Latest Posts, Featured Post
// Fully responsive using Tailwind CSS

const Home = () => {
    const categories = [
        "Web Development",
        "JavaScript",
        "UI/UX",
        "React",
        "Node.js",
        "Career",
    ];

    const posts = [
        {
            title: "Mastering JavaScript in 2025: A Complete Guide",
            desc: "Learn modern JS features, patterns, and real-world skills to boost your career.",
            date: "Nov 12, 2025",
            author: "Robust Knights",
        },
        {
            title: "Top 10 React UI Patterns You Should Know",
            desc: "Reusable design and performance patterns for production-grade React apps.",
            date: "Nov 10, 2025",
            author: "Mukesh Pathak",
        },
        {
            title: "How to Build Stunning Animation Websites",
            desc: "Beginner-friendly GSAP + Tailwind workflow for smooth, modern animations.",
            date: "Nov 8, 2025",
            author: "Harsh Sharma",
        },
    ];

    return (
        <div className="w-full">
            {/* HERO SECTION */}
            <section className="bg-gray-900 text-white py-20 px-6 text-center">
                <h1 className="text-4xl sm:text-5xl font-bold max-w-3xl mx-auto">
                    Read High‑Quality Web Development Tutorials
                </h1>
                <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg">
                    Learn modern frontend, backend, animations, UI/UX, and career tips written by experts.
                </p>
                <div className="mt-6">
                    <a href="#latest" className="bg-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 shadow">
                        Explore Posts
                    </a>
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="max-w-6xl mx-auto py-14 px-6">
                <h2 className="text-2xl font-bold mb-6">Categories</h2>
                <div className="flex flex-wrap gap-3">
                    {categories.map((cat, i) => (
                        <span
                            key={i}
                            className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-200 cursor-pointer"
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            </section>

            {/* FEATURED POST */}
            <section className="max-w-6xl mx-auto px-6 pb-10">
                <h2 className="text-2xl font-bold mb-6">Featured Post</h2>
                <div className="bg-white shadow rounded-xl p-6 sm:p-10">
                    <h3 className="text-3xl font-semibold mb-4">The Ultimate Roadmap to Become a Full‑Stack Developer</h3>
                    <p className="text-gray-600 text-lg mb-4">
                        Everything you need to learn frontend, backend, databases, deployment, and real‑world skills.
                    </p>
                    <button className="mt-2 bg-indigo-600 px-5 py-2 rounded-lg text-white hover:bg-indigo-700">
                        Read More
                    </button>
                </div>
            </section>

            {/* LATEST POSTS */}
            <section id="latest" className="max-w-6xl mx-auto px-6 pb-20">
                <h2 className="text-2xl font-bold mb-6">Latest Posts</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {posts.map((post, i) => (
                        <div key={i} className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
                            <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                            <p className="text-gray-600 mb-3">{post.desc}</p>
                            <div className="text-sm text-gray-500 flex justify-between">
                                <span>{post.author}</span>
                                <span>{post.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
