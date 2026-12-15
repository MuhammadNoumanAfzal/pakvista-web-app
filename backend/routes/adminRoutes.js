const express = require("express");
const store = require("../data/store");

const router = express.Router();

// Bookings endpoints
router.get("/bookings", (req, res) => {
  res.status(200).json(store.bookings);
});

router.post("/bookings", (req, res) => {
  const body = req.body || {};
  const nextNum = 1046 + store.bookings.length;
  const booking = {
    id: `PV-${nextNum}`,
    traveler: body.fullName || body.traveler || "Guest Traveler",
    email: body.email || "",
    phone: body.phone || "",
    packageId: body.packageId || "",
    packageName: body.packageName || "Custom Pakistan Tour",
    date: body.travelDate || body.date || new Date().toISOString().slice(0, 10),
    pickupTime: body.pickupTime || "06:00 AM — Islamabad (F-7)",
    guests: Number(body.guests) || 2,
    pricePerPerson: Number(body.pricePerPerson) || 0,
    amount: Number(body.amount) || 0,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  store.bookings.unshift(booking);
  res.status(201).json(booking);
});

router.patch("/bookings/:id", (req, res) => {
  const { id } = req.params;
  const idx = store.bookings.findIndex((b) => b.id === id);
  if (idx === -1) return res.status(404).json({ message: "Booking not found" });
  store.bookings[idx] = { ...store.bookings[idx], ...req.body };
  res.status(200).json(store.bookings[idx]);
});

// Inquiries endpoints
router.get("/inquiries", (req, res) => {
  res.status(200).json(store.inquiries);
});

router.post("/inquiries", (req, res) => {
  const body = req.body || {};
  const inquiry = {
    id: `INQ-${203 + store.inquiries.length}`,
    name: body.name || "Traveler",
    email: body.email || "",
    phone: body.phone || "",
    tripType: body.tripType || "Family Holiday",
    destination: body.destination || "Hunza & Attabad Lake",
    message: body.message || "",
    status: "Open",
    createdAt: new Date().toISOString(),
  };
  store.inquiries.unshift(inquiry);
  res.status(201).json(inquiry);
});

router.patch("/inquiries/:id", (req, res) => {
  const { id } = req.params;
  const idx = store.inquiries.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ message: "Inquiry not found" });
  store.inquiries[idx] = { ...store.inquiries[idx], ...req.body };
  res.status(200).json(store.inquiries[idx]);
});

router.delete("/inquiries/:id", (req, res) => {
  const { id } = req.params;
  store.inquiries = store.inquiries.filter((i) => i.id !== id);
  res.status(200).json({ message: "Inquiry deleted", id });
});

// Reviews endpoints (public approved + admin moderation)
router.get("/reviews", (req, res) => {
  const { status } = req.query;
  if (status) {
    return res
      .status(200)
      .json(store.reviews.filter((r) => r.status.toLowerCase() === status.toLowerCase()));
  }
  res.status(200).json(store.reviews);
});

router.post("/reviews", (req, res) => {
  const body = req.body || {};
  const review = {
    id: `REV-${305 + store.reviews.length}`,
    name: body.name || "Traveler",
    city: body.city || "Pakistan",
    trip: body.trip || "Hunza & Attabad Lake Grand Tour",
    rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
    comment: body.comment || "",
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  store.reviews.unshift(review);
  res.status(201).json(review);
});

router.patch("/reviews/:id", (req, res) => {
  const { id } = req.params;
  const idx = store.reviews.findIndex((r) => r.id === id);
  if (idx === -1) return res.status(404).json({ message: "Review not found" });
  store.reviews[idx] = { ...store.reviews[idx], ...req.body };
  res.status(200).json(store.reviews[idx]);
});

router.delete("/reviews/:id", (req, res) => {
  const { id } = req.params;
  store.reviews = store.reviews.filter((r) => r.id !== id);
  res.status(200).json({ message: "Review deleted", id });
});

// Blogs endpoints
router.get("/blogs", (req, res) => {
  res.status(200).json(store.blogs);
});

router.post("/blogs", (req, res) => {
  const body = req.body || {};
  const blog = {
    id:
      body.id ||
      (body.title || "post")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-") +
        "-" +
        Date.now().toString().slice(-4),
    title: body.title || "Untitled Travel Story",
    category: body.category || "Travel Guides",
    author: body.author || "PakVista Editorial",
    readTime: body.readTime || "4 min read",
    date:
      body.date ||
      new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    image:
      body.image ||
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
    excerpt: body.excerpt || "",
    content: body.content || "",
  };
  store.blogs.unshift(blog);
  res.status(201).json(blog);
});

router.put("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const idx = store.blogs.findIndex((b) => b.id === id);
  if (idx === -1) return res.status(404).json({ message: "Blog not found" });
  store.blogs[idx] = { ...store.blogs[idx], ...req.body, id };
  res.status(200).json(store.blogs[idx]);
});

router.delete("/blogs/:id", (req, res) => {
  const { id } = req.params;
  store.blogs = store.blogs.filter((b) => b.id !== id);
  res.status(200).json({ message: "Blog deleted", id });
});

// Analytics & Revenue summary endpoint
router.get("/analytics", (req, res) => {
  const activeBookings = store.bookings.filter((b) => b.status !== "Cancelled");
  const totalRevenue = activeBookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  const confirmedRevenue = store.bookings
    .filter((b) => b.status === "Confirmed" || b.status === "Completed")
    .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  const pendingRevenue = store.bookings
    .filter((b) => b.status === "Pending")
    .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);

  res.status(200).json({
    totalPackages: store.packages.length,
    totalBookings: store.bookings.length,
    openInquiries: store.inquiries.filter((i) => i.status === "Open").length,
    totalRevenue,
    confirmedRevenue,
    pendingRevenue,
    avgBookingValue: activeBookings.length
      ? Math.round(totalRevenue / activeBookings.length)
      : 0,
    monthlyMetrics: store.monthlyMetrics,
  });
});

module.exports = router;
