import React, { useEffect, useState } from "react";
import api from "../../api/auth";
import { toast } from "react-toastify";

const Blog = () => {
    const [posts, setPosts] = useState([]);

    const fetchMyPosts = async () => {
        try {
            const { data } = await api.get("/post/my-posts");
            setPosts(data.posts);
        } catch (error) {
            toast.error("Failed to load your blogs");
        }
    };

    useEffect(() => {
        fetchMyPosts();
    }, []);

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
                My Blog Posts
            </h1>

            {posts.length === 0 ? (
                <div className="text-center bg-gray-50 p-10 rounded-xl shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-700">
                        No blogs yet 😕
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Start your writing journey by creating your first blog post!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <div
                            key={post._id}
                            className="rounded-xl overflow-hidden shadow hover:shadow-lg bg-white transition-all duration-300"
                        >
                            {/* Image */}
                            <div className="h-48 w-full bg-gray-200">
                                <img
                                    src={post.featuredImage || "https://via.placeholder.com/600x400"}
                                    alt="Blog Thumbnail"
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="p-5">
                                {/* Category */}
                                <span className="text-sm bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">
                                    {post.category}
                                </span>

                                {/* Title */}
                                <h2 className="text-xl font-semibold mt-3 text-gray-800 line-clamp-2">
                                    {post.title}
                                </h2>

                                {/* Content Preview */}
                                <p className="text-gray-600 mt-2 text-sm line-clamp-3">
                                    {post.content}
                                </p>

                                {/* Footer */}
                                <div className="flex items-center justify-between mt-4">
                                    <p className="text-gray-400 text-xs">
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </p>

                                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                                        Read More →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Blog;
