import User from "./User.js";
import Blog from "./Blog.js";
import {connectDB} from "../config/db.js"
import dotenv from "dotenv";
dotenv.config();

await connectDB();

const user = await User.create({
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "admin"
})
const blog = await Blog.create({
    title: "Sample Blog Post",
    slug: "sample-blog-post",
    content: {
        type: "doc",
        content: [
            {
                type: "paragraph",
                content: [{ type: "text", text: "This is a sample blog post." }]
            }
        ]
    },
    author: user._id,
    tags: ["sample", "blog"],
    thumbnail: "https://via.placeholder.com/150"
})

console.log("✅ Seeded user and blog");
process.exit();