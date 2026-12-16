const express = require("express");
const crypto = require("crypto");
const Package = require("../models/packageModel");
const Booking = require("../models/bookingModel");
const Inquiry = require("../models/inquiryModel");
const Review = require("../models/reviewModel");
const Blog = require("../models/blogModel");
const Admin = require("../models/adminModel");
const Category = require("../models/categoryModel");
const store = require("../data/store");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

// Verify current session & role
router.get("/auth/me", requireAuth, (req, res) => {
  res.status(200).json({ user: req.user });
});

// Real Admin Authentication (backed by MongoDB Atlas)
router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (!admin || !admin.verifyPassword(password)) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const secret = process.env.AUTH_SECRET || "pakvista-secure-session-key";
    const payload = Buffer.from(
      JSON.stringify({ id: admin._id, email: admin.email, role: admin.role, iat: Date.now() })
    ).toString("base64url");
    const signature = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
    const token = `${payload}.${signature}`;

    res.status(200).json({
      token,
      user: {
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Categories endpoints (live MongoDB)
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: 1 }).lean();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/categories", requireAuth, requireRole("Super Admin", "Tour Manager"), async (req, res) => {
  try {
    const body = req.body || {};
    const name = (body.name || "").trim();
    if (!name) return res.status(400).json({ message: "Category name is required." });

    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-3);
    const created = await Category.create({
      id,
      name,
      tagline: body.tagline || "Curated Northern Pakistan tours",
      trips: body.trips || "New Category",
      image:
        body.image ||
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&q=75&fm=webp",
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/categories/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const deleted = await Category.findOneAndDelete({ id: req.params.id });
    if (!deleted) return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ message: "Category deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bookings endpoints
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/bookings", async (req, res) => {
  try {
    const body = req.body || {};
    const count = await Booking.countDocuments();
    const booking = await Booking.create({
      id: body.id || `PV-${1046 + count}-${Date.now().toString().slice(-3)}`,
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
    });
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/bookings/:id", requireAuth, requireRole("Super Admin", "Tour Manager"), async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Booking.findOneAndUpdate({ id }, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Inquiries endpoints
router.get("/inquiries", async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/inquiries", async (req, res) => {
  try {
    const body = req.body || {};
    const count = await Inquiry.countDocuments();
    const inquiry = await Inquiry.create({
      id: body.id || `INQ-${203 + count}-${Date.now().toString().slice(-3)}`,
      name: body.name || "Traveler",
      email: body.email || "",
      phone: body.phone || "",
      tripType: body.tripType || "Family Holiday",
      destination: body.destination || "Hunza & Attabad Lake",
      message: body.message || "",
      status: "Open",
    });
    res.status(201).json(inquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/inquiries/:id", requireAuth, requireRole("Super Admin", "Tour Manager"), async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Inquiry.findOneAndUpdate({ id }, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Inquiry not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/inquiries/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Inquiry.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ message: "Inquiry not found" });
    res.status(200).json({ message: "Inquiry deleted", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reviews endpoints (public approved + admin moderation)
router.get("/reviews", async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status: new RegExp(`^${status}$`, "i") } : {};
    const reviews = await Review.find(filter).sort({ createdAt: -1 }).lean();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/reviews", async (req, res) => {
  try {
    const body = req.body || {};
    const count = await Review.countDocuments();
    const review = await Review.create({
      id: body.id || `REV-${305 + count}-${Date.now().toString().slice(-3)}`,
      name: body.name || "Traveler",
      city: body.city || "Pakistan",
      trip: body.trip || "Hunza & Attabad Lake Grand Tour",
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
      comment: body.comment || "",
      status: "Pending",
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/reviews/:id", requireAuth, requireRole("Super Admin", "Content Editor"), async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Review.findOneAndUpdate({ id }, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Review not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/reviews/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Review.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ message: "Review not found" });
    res.status(200).json({ message: "Review deleted", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Blogs endpoints
router.get("/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/blogs", requireAuth, requireRole("Super Admin", "Content Editor"), async (req, res) => {
  try {
    const body = req.body || {};
    const blog = await Blog.create({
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
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/blogs/:id", requireAuth, requireRole("Super Admin", "Content Editor"), async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Blog.findOneAndUpdate({ id }, { ...req.body, id }, { new: true });
    if (!updated) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/blogs/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Blog.findOneAndDelete({ id });
    if (!deleted) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json({ message: "Blog deleted", id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Analytics & Revenue summary endpoint
router.get("/analytics", async (req, res) => {
  try {
    const [totalPackages, bookings, openInquiries] = await Promise.all([
      Package.countDocuments(),
      Booking.find().lean(),
      Inquiry.countDocuments({ status: "Open" }),
    ]);

    const activeBookings = bookings.filter((b) => b.status !== "Cancelled");
    const totalRevenue = activeBookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
    const confirmedRevenue = bookings
      .filter((b) => b.status === "Confirmed" || b.status === "Completed")
      .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
    const pendingRevenue = bookings
      .filter((b) => b.status === "Pending")
      .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);

    res.status(200).json({
      totalPackages,
      totalBookings: bookings.length,
      openInquiries,
      totalRevenue,
      confirmedRevenue,
      pendingRevenue,
      avgBookingValue: activeBookings.length
        ? Math.round(totalRevenue / activeBookings.length)
        : 0,
      monthlyMetrics: store.monthlyMetrics,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
