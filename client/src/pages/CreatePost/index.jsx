import React, { useState } from "react";
import api from "../../api/auth";
import { toast } from "react-toastify";

const CreatePost = () => {
    const [post, setPost] = useState({
        title: "",
        content: "",
        category: "",
        tags: "",
        featuredImage: ""
    });

    const handleChange = (e) => {
        setPost({ ...post, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!post.title || !post.content || !post.category) {
            toast.error("Title, content & category required");
            return;
        }

        try {
            const { data } = await api.post(
                "/post/create",
                {
                    ...post,
                    tags: post.tags.split(",").map(t => t.trim()),
                },
                { withCredentials: true }
            );

            toast.success(data.message);
            setPost({ title: "", content: "", category: "", tags: "", featuredImage: "" });

        } catch (error) {
            toast.error(error?.response?.data?.message || "Error creating post");
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow mt-6">
            <h1 className="text-2xl font-bold mb-4">Create Blog Post</h1>

            <input
                type="text"
                name="title"
                value={post.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded mb-4"
                placeholder="Post Title"
            />

            <textarea
                name="content"
                value={post.content}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded mb-4"
                placeholder="Write your blog content..."
            />

            <input
                type="text"
                name="category"
                value={post.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded mb-4"
                placeholder="Category (e.g. JavaScript)"
            />

            <input
                type="text"
                name="tags"
                value={post.tags}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded mb-4"
                placeholder="Tags (comma separated)"
            />

            <input
                type="text"
                name="featuredImage"
                value={post.featuredImage}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded mb-4"
                placeholder="Image URL"
            />

            <button
                onClick={handleSubmit}
                className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
                Create Post
            </button>
        </div>
    );
};

export default CreatePost;
