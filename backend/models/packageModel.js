const mongoose = require("mongoose");

const itineraryItemSchema = new mongoose.Schema(
  {
    day: { type: String, default: "" },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
  },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    tag: { type: String, default: "Featured" },
    category: { type: String, default: "Family Holidays" },
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    priceLabel: { type: String, default: "" },
    rating: { type: Number, default: 4.8 },
    reviews: { type: Number, default: 0 },
    image: { type: String, default: "" },
    gallery: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    overview: { type: String, default: "" },
    groupSize: { type: String, default: "2 – 14 Guests" },
    altitude: { type: String, default: "2,200m – 4,100m" },
    bestSeason: { type: String, default: "April – October" },
    departure: { type: String, default: "Islamabad" },
    included: { type: [String], default: [] },
    excluded: { type: [String], default: [] },
    itinerary: { type: [itineraryItemSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Package", packageSchema);
