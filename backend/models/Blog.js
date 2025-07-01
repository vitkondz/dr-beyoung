import mongoose from "mongoose";
import User from "./User.js";

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: Object, required: true }, // tiptap json
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    tags: [String],
    thumbnail: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  }, { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
