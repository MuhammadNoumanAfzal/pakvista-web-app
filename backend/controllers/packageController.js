const Package = require("../models/packageModel");

const getPackages = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPackage = async (req, res) => {
  try {
    const body = req.body || {};
    const numericPrice = Number(body.price) || 0;
    const newPkg = await Package.create({
      groupSize: "2 – 14 Guests",
      altitude: "2,200m – 4,100m",
      bestSeason: "April – October",
      departure: "Islamabad",
      included: [
        "Verified 4-star mountain stays",
        "Luxury AC transport & 4x4 jeeps",
        "Daily breakfast & local tour guide",
      ],
      excluded: [
        "Lunches and personal expenses",
        "Optional adventure activities",
      ],
      ...body,
      id:
        body.id ||
        (body.title || "tour")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-") +
          "-" +
          Date.now().toString().slice(-4),
      price: numericPrice,
      priceLabel: body.priceLabel || `PKR ${numericPrice.toLocaleString()}`,
      rating: Number(body.rating) || 4.8,
      reviews: Number(body.reviews) || 0,
      gallery:
        Array.isArray(body.gallery) && body.gallery.length
          ? body.gallery
          : [body.image].filter(Boolean),
    });
    res.status(201).json(newPkg);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Package.findOne({ id });
    if (!existing) return res.status(404).json({ message: "Package not found" });

    const numericPrice = Number(req.body.price ?? existing.price) || 0;
    const updated = await Package.findOneAndUpdate(
      { id },
      {
        ...req.body,
        id,
        price: numericPrice,
        priceLabel: `PKR ${numericPrice.toLocaleString()}`,
      },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Package.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ message: "Package not found" });
    res.status(200).json({ message: "Package deleted", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
};
