const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    tripType: { type: String, default: "Family Holiday" },
    destination: { type: String, default: "Hunza & Attabad Lake" },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Open", "Resolved"],
      default: "Open",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);
