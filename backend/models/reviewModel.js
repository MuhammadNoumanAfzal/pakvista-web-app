const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    city: { type: String, default: "Pakistan" },
    trip: { type: String, default: "Hunza & Attabad Lake Grand Tour" },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    comment: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
