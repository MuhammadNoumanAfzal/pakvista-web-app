const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, unique: true, trim: true },
    tagline: { type: String, default: "Curated Northern Pakistan tours" },
    trips: { type: String, default: "New Category" },
    image: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&q=75&fm=webp",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);
