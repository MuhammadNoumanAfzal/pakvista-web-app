const Package = require("../models/packageModel");
const Booking = require("../models/bookingModel");
const Inquiry = require("../models/inquiryModel");
const Review = require("../models/reviewModel");
const Blog = require("../models/blogModel");
const Admin = require("../models/adminModel");
const Category = require("../models/categoryModel");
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

    const catCount = await Category.countDocuments();
    if (catCount === 0) {
      const defaultCategories = [
        {
          id: "family-holidays",
          name: "Family Holidays",
          trips: "18 Packages",
          tagline: "Comfortable resorts & scenic drives",
          image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=640&q=75&fm=webp",
        },
        {
          id: "adventure-camping",
          name: "Adventure & Camping",
          trips: "12 Packages",
          tagline: "Stargazing & bonfire nights",
          image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=640&q=75&fm=webp",
        },
        {
          id: "mountain-treks",
          name: "Mountain Treks",
          trips: "14 Packages",
          tagline: "Karakoram & Himalayan trails",
          image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&q=75&fm=webp",
        },
        {
          id: "honeymoon-escapes",
          name: "Honeymoon Escapes",
          trips: "9 Packages",
          tagline: "Private lakesides & cozy chalets",
          image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=640&q=75&fm=webp",
        },
        {
          id: "4x4-road-trips",
          name: "4x4 Road Trips",
          trips: "11 Packages",
          tagline: "Deosai, Babusar & Khunjerab Pass",
          image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=640&q=75&fm=webp",
        },
      ];
      await Category.insertMany(defaultCategories);
      seeded.push(`categories(${defaultCategories.length})`);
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
