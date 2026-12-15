const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    traveler: { type: String, required: true, trim: true },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    packageId: { type: String, default: "" },
    packageName: { type: String, required: true },
    date: { type: String, default: "" },
    pickupTime: { type: String, default: "06:00 AM — Islamabad (F-7)" },
    guests: { type: Number, default: 2 },
    pricePerPerson: { type: Number, default: 0 },
    amount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
