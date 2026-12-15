const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Travel Guides" },
    author: { type: String, default: "PakVista Editorial" },
    readTime: { type: String, default: "4 min read" },
    date: { type: String, default: "" },
    image: { type: String, default: "" },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
