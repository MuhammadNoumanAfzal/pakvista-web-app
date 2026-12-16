const Package = require("../models/packageModel");
const Booking = require("../models/bookingModel");
const Inquiry = require("../models/inquiryModel");
const Review = require("../models/reviewModel");
const Blog = require("../models/blogModel");
const Admin = require("../models/adminModel");
const store = require("../data/store");

const seedDB = async () => {
  try {
    const [pkgCount, bookingCount, inquiryCount, reviewCount, blogCount, adminCount] =
      await Promise.all([
        Package.countDocuments(),
        Booking.countDocuments(),
        Inquiry.countDocuments(),
        Review.countDocuments(),
        Blog.countDocuments(),
        Admin.countDocuments(),
      ]);

    const seeded = [];

    const defaultAdmins = [
      {
        email: process.env.ADMIN_EMAIL || "admin@pakvista.com",
        password: process.env.ADMIN_PASSWORD || "admin123",
        name: "Salman Karim",
        role: "Super Admin",
      },
      {
        email: "manager@pakvista.com",
        password: "manager123",
        name: "Hira Naveed",
        role: "Tour Manager",
      },
      {
        email: "editor@pakvista.com",
        password: "editor123",
        name: "Usman Farooq",
        role: "Content Editor",
      },
    ];

    let seededAdmins = 0;
    for (const acc of defaultAdmins) {
      const exists = await Admin.findOne({ email: acc.email });
      if (!exists) {
        const { salt, passwordHash } = Admin.hashPassword(acc.password);
        await Admin.create({
          email: acc.email,
          passwordHash,
          salt,
          name: acc.name,
          role: acc.role,
        });
        seededAdmins++;
      }
    }
    if (seededAdmins > 0) {
      seeded.push(`admins(${seededAdmins})`);
    }

    if (pkgCount === 0 && store.packages.length > 0) {
      await Package.insertMany(store.packages);
      seeded.push(`packages(${store.packages.length})`);
    }
    if (bookingCount === 0 && store.bookings.length > 0) {
      await Booking.insertMany(store.bookings);
      seeded.push(`bookings(${store.bookings.length})`);
    }
    if (inquiryCount === 0 && store.inquiries.length > 0) {
      await Inquiry.insertMany(store.inquiries);
      seeded.push(`inquiries(${store.inquiries.length})`);
    }
    if (reviewCount === 0 && store.reviews.length > 0) {
      await Review.insertMany(store.reviews);
      seeded.push(`reviews(${store.reviews.length})`);
    }
    if (blogCount === 0 && store.blogs.length > 0) {
      await Blog.insertMany(store.blogs);
      seeded.push(`blogs(${store.blogs.length})`);
    }

    if (seeded.length > 0) {
      console.log(`Seeded MongoDB Atlas collections: ${seeded.join(", ")}`);
    } else {
      console.log("MongoDB Atlas collections already populated.");
    }
  } catch (error) {
    console.error(`MongoDB seed error: ${error.message}`);
  }
};

module.exports = seedDB;
