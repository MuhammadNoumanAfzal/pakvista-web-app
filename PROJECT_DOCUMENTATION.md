# PakVista — Travel & Tourism (Project Documentation)

**Live Website:** https://pakvista.byzunash.com  
**Live API:** https://api.byzunash.com/api  
**Repository:** https://github.com/MuhammadNoumanAfzal/pakvista-web-app

---

## 1. Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM 7, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react` icons, and `Lenis` smooth scrolling.
- **Backend:** Node.js, Express 5 (`cors`, `dotenv`, `nodemon`), RESTful MVC architecture, and Node's built-in `crypto` module (`scrypt` password hashing + HMAC-SHA256 signed session tokens).
- **Database:** MongoDB Atlas (Cloud) via Mongoose 9 with automated one-time collection seeding (`backend/config/seedDB.js`).
- **Deployment:** Hostinger Web Apps (Git Auto-Deploy) with separate subdomains for Frontend (`pakvista.byzunash.com`) and Backend (`api.byzunash.com`), plus `.htaccess` SPA routing.

---

## 2. Frontend Pages (`frontend/src/pages/`)

1. **Home (`/`)**  
   Features a full-screen auto-sliding Northern Pakistan destination hero, a floating search bar (connected via URL query parameters to `/packages`), and an auto-scrolling Travel Style category carousel synced with MongoDB. Also includes Signature Packages, Popular Destinations, How It Works, Why Choose Us, 3D-tilt Traveler Reviews, and an animated CTA & Footer.

2. **Packages (`/packages`)**  
   Displays all live tour packages fetched from MongoDB Atlas with real-time search, category filters, duration filters, and price/rating sorting. Automatically smooth-scrolls to filtered results when arriving from the Home search bar, and includes an interactive Seasonal Travel Calendar and Custom Trip Budget Estimator.

3. **Package Detail (`/packages/:id`)**  
   Presents an auto-playing multi-image photo gallery, quick trip specifications (altitude, best season, group size, departure), formatted bullet-point overview, day-by-day itinerary, and What's Included / Not Included lists. Includes a live Booking Form that submits reservations directly to `POST /api/bookings`.

4. **Services (`/services`)**  
   Showcases PakVista's travel services through an interactive editorial split-screen layout with a sticky live photo preview and an asymmetrical Bento portfolio highlighting private transfers, 4x4 expeditions, and custom group tours.

5. **Approach (`/approach`)**  
   Explains PakVista's 6-step trip planning process via a draggable horizontal journey slider alongside 3D-flipping Core Values cards detailing safety, transparency, and local community support.

6. **About (`/about`)**  
   Tells the PakVista story with Northern Pakistan photography, 3D core-value cards, scroll-driven impact statistics, and a Team Grid featuring interactive slide-over bio drawers for regional guides and planners.

7. **Blog (`/blog`) & Blog Detail (`/blog/:id`)**  
   Fetches live travel stories and guides from MongoDB (`/api/blogs`) with instant keyword search and category filtering. Clicking any article opens a clean, formatted reading view with author metadata and cover imagery.

8. **Reviews (`/reviews`)**  
   Displays verified, admin-approved traveler testimonials (`GET /api/reviews?status=Approved`) along with a public submission form (`POST /api/reviews`) that queues new reviews for moderation in the Admin Dashboard.

9. **Contact (`/contact`)**  
   Provides a split luxury concierge contact interface with direct Islamabad office details and an inquiry form (`POST /api/inquiries`) that saves custom trip requests directly to MongoDB Atlas.

10. **Support (`/support`) & Privacy Policy (`/privacy-policy`)**  
    The Support page offers a categorized FAQ accordion covering bookings, cancellations, and safety guidelines. The Privacy Policy page provides a structured legal overview with a sticky Table of Contents.

11. **Admin Dashboard (`/dashboard`)**  
    A standalone Emerald Green & White management panel protected by Role-Based Authentication. Features a live **Notification Bell Center** (for pending bookings, open contact inquiries, and pending reviews), an interactive SVG Revenue & Bookings Trajectory line/area chart, Operations Health panel, Package & Category CRUD with multi-image uploads and bullet-point editors, Booking management with detail receipts, Revenue analytics, Blog editor, Review moderation, and Contact Responses.

---

## 3. Backend Modules (`backend/`)

1. **Packages Module (`models/packageModel.js`, `controllers/packageController.js`, `routes/packageRoutes.js`)**  
   Manages the complete lifecycle of tour packages (`GET`, `POST`, `PUT`, `DELETE /api/packages`) stored in MongoDB Atlas, including pricing, multi-image galleries, highlights, inclusions/exclusions, and day-by-day itineraries.

2. **Categories Module (`models/categoryModel.js`, `routes/adminRoutes.js`)**  
   Provides dynamic travel category management (`GET`, `POST`, `DELETE /api/categories`). Any category added from the Admin Dashboard is persisted in MongoDB and immediately reflected in both the Package creation form and the Home page carousel.

3. **Bookings Module (`models/bookingModel.js`, `routes/adminRoutes.js`)**  
   Handles public tour reservations (`POST /api/bookings`) and admin management (`GET /api/bookings`, `PATCH /api/bookings/:id`) to update booking statuses (`Pending`, `Confirmed`, `Completed`, `Cancelled`) and track guest counts and pickup slots.

4. **Inquiries Module (`models/inquiryModel.js`, `routes/adminRoutes.js`)**  
   Captures custom trip inquiries from the Contact page (`POST /api/inquiries`) and allows admins to view, resolve/reopen (`PATCH /api/inquiries/:id`), or delete (`DELETE /api/inquiries/:id`) customer messages.

5. **Reviews Module (`models/reviewModel.js`, `routes/adminRoutes.js`)**  
   Supports public review submissions (`POST /api/reviews`) with a default `Pending` status and admin moderation (`PATCH`, `DELETE /api/reviews/:id`) so only `Approved` reviews appear on the public website.

6. **Blogs Module (`models/blogModel.js`, `routes/adminRoutes.js`)**  
   Powers the travel journal with full CRUD (`GET`, `POST`, `PUT`, `DELETE /api/blogs`), storing formatted content, excerpts, categories, read times, and cover images in MongoDB Atlas.

7. **Analytics & Auto-Seed (`routes/adminRoutes.js`, `config/seedDB.js`)**  
   `GET /api/analytics` aggregates live MongoDB counts, total/confirmed/pending revenue, average booking value, and monthly trajectory metrics. `seedDB.js` automatically populates empty Atlas collections on first boot.

---

## 4. Role-Based Authentication (RBAC)

PakVista implements real, MongoDB-backed Role-Based Access Control via `models/adminModel.js`, `middleware/authMiddleware.js`, and `POST /api/auth/login` + `GET /api/auth/me`:

- **Password Security:** Passwords are never stored in plain text. Each admin record stores a unique 16-byte random `salt` and a 64-byte `scrypt` `passwordHash`, verified using constant-time `crypto.timingSafeEqual`.
- **Token Verification:** On login, the backend issues an HMAC-SHA256 signed Bearer token (`Authorization: Bearer <token>`). Protected routes run `requireAuth` followed by `requireRole(...)`, returning `401 Unauthorized` or `403 Forbidden` when permissions are insufficient.
- **Seeded Roles & Permissions:**

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@pakvista.com` | `admin123` | Full access to all modules, Financial Revenue, and Delete actions |
| **Tour Manager** | `manager@pakvista.com` | `manager123` | Overview, Packages (Add/Edit), Categories (Add), Bookings, Contact Responses |
| **Content Editor** | `editor@pakvista.com` | `editor123` | Overview, Blog & Editor (Create/Edit), Reviews Moderation (Approve/Reject) |

- **Frontend Enforcement:** `AdminSidebar.jsx` dynamically renders only the navigation items permitted for the signed-in user's role, displays the active role badge, and attaches the Bearer token to every admin API request in `Dashboard.jsx`.
