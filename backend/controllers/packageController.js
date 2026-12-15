const store = require("../data/store");

const getPackages = (req, res) => {
  res.status(200).json(store.packages);
};

const createPackage = (req, res) => {
  const body = req.body || {};
  const numericPrice = Number(body.price) || 0;
  const newPkg = {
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
  };
  store.packages.unshift(newPkg);
  res.status(201).json(newPkg);
};

const updatePackage = (req, res) => {
  const { id } = req.params;
  const idx = store.packages.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Package not found" });
  const numericPrice = Number(req.body.price ?? store.packages[idx].price) || 0;
  store.packages[idx] = {
    ...store.packages[idx],
    ...req.body,
    id,
    price: numericPrice,
    priceLabel: `PKR ${numericPrice.toLocaleString()}`,
  };
  res.status(200).json(store.packages[idx]);
};

const deletePackage = (req, res) => {
  const { id } = req.params;
  const before = store.packages.length;
  store.packages = store.packages.filter((p) => p.id !== id);
  if (store.packages.length === before) {
    return res.status(404).json({ message: "Package not found" });
  }
  res.status(200).json({ message: "Package deleted", id });
};

module.exports = {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
};
