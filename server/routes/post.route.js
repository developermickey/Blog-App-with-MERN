const express = require("express");
const router = express.Router();
const Post = require("../models/post.model");
const verifyToken = require("../middleware/verifyToken");

// Utility: generate slug
const generateSlug = (title) => {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")     // remove special chars
        .replace(/\s+/g, "-")         // whitespace to hyphens
        .replace(/--+/g, "-");        // multiple hyphens → single
};

// CREATE POST
router.post("/create", verifyToken, async (req, res) => {
    try {
        const { title, content, category, tags, featuredImage } = req.body;

        // Validate fields
        if (!title || !content || !category) {
            return res.status(400).json({
                message: "Title, content and category are required",
                success: false
            });
        }

        const slug = generateSlug(title);

        // Check if slug already exists
        const exists = await Post.findOne({ slug });
        if (exists) {
            return res.status(409).json({
                message: "A post with similar title already exists",
                success: false
            });
        }

        // Create Post
        const newPost = await Post.create({
            title,
            slug,
            content,
            category,
            tags,
            featuredImage,
            author: req.user.userId, // from verifyToken
        });

        return res.status(201).json({
            message: "Post created successfully",
            success: true,
            post: newPost
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error creating post",
            success: false
        });
    }
});

router.get("/my-posts", verifyToken, async (req, res) => {
    try {
        const posts = await Post.find({ author: req.user.userId }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            posts
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
});

module.exports = router;
