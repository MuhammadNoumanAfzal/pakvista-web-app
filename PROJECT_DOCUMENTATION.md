# PakVista — Travel & Tourism Web Application
**Simple Project Overview for Team & Presentation**

- **Live Website:** https://pakvista.byzunash.com
- **Admin Dashboard:** https://pakvista.byzunash.com/dashboard
- **Live Backend API:** https://api.byzunash.com/api


---

## What Is PakVista?
PakVista is a full-stack Travel & Tourism web application built for exploring and booking curated Northern Pakistan tours (Hunza, Skardu, Fairy Meadows, Swat, Neelum Valley, and Naran). Visitors can browse tours, filter by destination or category, book trips, read travel blogs, and leave reviews — while staff manage everything from a secure, role-based Admin Dashboard.

---

## Tech Stack (Simple Summary)

| Layer | Technology Used | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, React Router | Fast, modern, responsive website & Admin UI |
| **Backend** | Node.js, Express.js | REST APIs, authentication, and business logic |
| **Database** | MongoDB Atlas (Cloud) + Mongoose | Permanent cloud storage for all app data |
| **Hosting** | Hostinger (Git Auto-Deploy) | Live subdomains for Frontend & Backend |

---

## Website Pages (What Users See)

1. **Home Page (`/`)**  
   Full-screen Northern Pakistan photo slider, quick trip search bar, travel style categories, featured tours, why-choose-us highlights, customer reviews, and animated footer.

2. **Packages Page (`/packages`)**  
   Shows all live tour packages from MongoDB with search, category filters, duration filters, price sorting, a seasonal travel calendar, and a custom trip budget estimator.

3. **Package Details (`/packages/:id`)**  
   Full tour view with a multi-photo slider, bullet-point overview, day-by-day itinerary, What's Included / Not Included lists, and a live Booking Form.

4. **Services (`/services`) & Approach (`/approach`)**  
   Highlights PakVista's travel services (private cars, 4x4 jeeps, guided tours) and explains our 6-step trip planning process and core values.

5. **About Us (`/about`)**  
   Shares PakVista's story, key traveler stats, and team profiles with interactive bio drawers.

6. **Blog (`/blog`) & Blog Reader (`/blog/:id`)**  
   Live travel guides and stories fetched from the database with search and category filtering.

7. **Reviews (`/reviews`)**  
   Displays admin-approved customer reviews and lets travelers submit new reviews for approval.

8. **Contact (`/contact`), Support (`/support`) & Privacy Policy (`/privacy-policy`)**  
   Contact form that saves inquiries directly to the database, an FAQ accordion for common questions, and a clean privacy policy page.

---

## Admin Dashboard (`/dashboard`)

A dedicated management panel where the team controls the entire website in real time:
- **Live Overview & Interactive Chart:** Revenue & bookings line/area chart, pending alerts, and confirmed vs. pending revenue breakdown.
- **Notification Bell:** Live unread counter for new **Bookings**, **Contact Inquiries**, and **Pending Reviews** with 1-click navigation.
- **Packages & Categories:** Add/edit/delete tour packages (with multiple photo uploads, bullet-point day routines, and Included/Excluded lists) and manage custom categories.
- **Bookings & Revenue:** View all customer bookings, open booking receipts, update status (`Pending`, `Confirmed`, `Completed`, `Cancelled`), and track revenue.
- **Blog, Reviews & Inquiries:** Publish/edit blog posts, approve/reject traveler reviews, and resolve customer contact messages.

---

## Backend Modules (How Data Is Stored in MongoDB)

1. **Packages (`/api/packages`):** Stores all tour packages, prices, galleries, itineraries, and inclusions.
2. **Categories (`/api/categories`):** Stores custom travel categories synced to both the Admin form and Home page.
3. **Bookings (`/api/bookings`):** Saves customer reservations and tracks booking statuses.
4. **Inquiries (`/api/inquiries`):** Saves messages sent from the Contact page.
5. **Reviews (`/api/reviews`):** Stores traveler reviews (new reviews start as `Pending` until approved by Admin).
6. **Blogs (`/api/blogs`):** Stores travel articles and cover images.
7. **Analytics (`/api/analytics`):** Calculates live total packages, bookings, revenue, and monthly trends.

---

## Role-Based Login (3 Staff Roles)

Passwords are encrypted in MongoDB Atlas (salted `scrypt` hashing) and every admin action is verified with a signed Bearer token. Each role only sees the sections they are allowed to manage:

| Role | Email | Password | What They Can Access |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@pakvista.com` | `admin123` | Everything (full access + Revenue + Delete) |
| **Tour Manager** | `manager@pakvista.com` | `manager123` | Dashboard, Packages, Categories, Bookings, Inquiries |
| **Content Editor** | `editor@pakvista.com` | `editor123` | Dashboard, Blog & Editor, Reviews Moderation |
