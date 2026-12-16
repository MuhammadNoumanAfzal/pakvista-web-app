import { useCallback, useEffect, useState } from "react";
import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  DollarSign,
  Eye,
  Menu,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  XCircle,
} from "lucide-react";
import { packagesData } from "../data/packagesData";
import { useToast } from "../context/ToastContext";
import AdminLogin from "../components/admin/AdminLogin";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminPackagesTable from "../components/admin/AdminPackagesTable";
import AdminPackageForm from "../components/admin/AdminPackageForm";
import AdminCategoriesManager from "../components/admin/AdminCategoriesManager";
import AdminAnalytics from "../components/admin/AdminAnalytics";
import AdminRevenueView from "../components/admin/AdminRevenueView";
import AdminBookingDetail from "../components/admin/AdminBookingDetail";
import AdminBlogEditor from "../components/admin/AdminBlogEditor";
import ConfirmModal from "../components/admin/ConfirmModal";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api");

const statusBadge = {
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-sky-50 text-sky-700 border-sky-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

function Dashboard() {
  const { showToast } = useToast();
  const [admin, setAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem("pakvista_admin_auth");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeView, setActiveView] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [packages, setPackages] = useState(packagesData);
  const [categories, setCategories] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [reviewFilter, setReviewFilter] = useState("All");
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    confirmedRevenue: 0,
    pendingRevenue: 0,
    avgBookingValue: 0,
    monthlyMetrics: [],
  });

  const [bookingFilter, setBookingFilter] = useState("All");
  const [bookingSearch, setBookingSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editingPkg, setEditingPkg] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    ...bookings
      .filter((b) => b.status === "Pending")
      .map((b) => ({
        id: `book-${b.id}`,
        type: "Booking",
        title: `New Booking: ${b.traveler}`,
        subtitle: `${b.packageName} • ${b.guests} guests`,
        targetView: "bookings-all",
        badgeClass: "bg-amber-100 text-amber-800",
      })),
    ...inquiries
      .filter((i) => i.status === "Open")
      .map((i) => ({
        id: `inq-${i.id}`,
        type: "Contact",
        title: `Inquiry from ${i.name}`,
        subtitle: `${i.destination} — ${i.tripType}`,
        targetView: "inquiries",
        badgeClass: "bg-sky-100 text-sky-800",
      })),
    ...reviews
      .filter((r) => r.status === "Pending")
      .map((r) => ({
        id: `rev-${r.id}`,
        type: "Review",
        title: `Pending Review: ${r.name}`,
        subtitle: `${r.rating}★ on ${r.trip}`,
        targetView: "reviews",
        badgeClass: "bg-emerald-100 text-emerald-800",
      })),
  ];

  useEffect(() => {
    document.title = "PakVista Admin — Management Panel";
    return () => {
      document.title = "PakVista — Northern Pakistan Tours & Travel";
    };
  }, []);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [pkgRes, bookRes, inqRes, anaRes, revRes, blogRes, catRes] = await Promise.all([
        fetch(`${API_BASE}/packages`),
        fetch(`${API_BASE}/bookings`),
        fetch(`${API_BASE}/inquiries`),
        fetch(`${API_BASE}/analytics`),
        fetch(`${API_BASE}/reviews`),
        fetch(`${API_BASE}/blogs`),
        fetch(`${API_BASE}/categories`),
      ]);
      if (pkgRes.ok) setPackages(await pkgRes.json());
      if (bookRes.ok) setBookings(await bookRes.json());
      if (inqRes.ok) setInquiries(await inqRes.json());
      if (anaRes.ok) setAnalytics(await anaRes.json());
      if (revRes.ok) setReviews(await revRes.json());
      if (blogRes.ok) setBlogs(await blogRes.json());
      if (catRes.ok) setCategories(await catRes.json());
    } catch {
      showToast({
        title: "Backend Offline",
        message: "Using local fallback data. Start backend on port 5000 for live sync.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (admin) fetchAllData();
  }, [admin, fetchAllData]);

  if (!admin) {
    return <AdminLogin onLoginSuccess={(user) => setAdmin(user)} />;
  }

  const handleAddCategory = async (payload) => {
    const res = await fetch(`${API_BASE}/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast({ title: "Category Added", message: `"${payload.name}" is now live.`, type: "success" });
      await fetchAllData();
    } else {
      const err = await res.json().catch(() => ({}));
      showToast({ title: "Failed", message: err.message || "Could not add category.", type: "error" });
    }
  };

  const handleDeleteCategory = async (id) => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: "DELETE",
      headers: admin?.token ? { Authorization: `Bearer ${admin.token}` } : {},
    });
    if (res.ok) {
      showToast({ title: "Category Deleted", message: "Removed from MongoDB.", type: "info" });
      await fetchAllData();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("pakvista_admin_auth");
    setAdmin(null);
    showToast({
      title: "Signed Out",
      message: "You have been logged out of the Admin Panel.",
      type: "success",
    });
  };

  const handleSavePackage = async (pkg) => {
    try {
      if (editingPkg) {
        const res = await fetch(`${API_BASE}/packages/${pkg.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
          body: JSON.stringify(pkg),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          showToast({
            title: "Update Failed",
            message: err.message || `Server error (${res.status}). Please sign out & sign in again.`,
            type: "error",
          });
          return;
        }
        const updated = await res.json();
        setPackages((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        showToast({
          title: "Package Updated",
          message: `"${updated.title}" saved to MongoDB Atlas.`,
          type: "success",
        });
      } else {
        const res = await fetch(`${API_BASE}/packages`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
          body: JSON.stringify(pkg),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          showToast({
            title: "Publish Failed",
            message: err.message || `Server error (${res.status}). Please sign out & sign in again.`,
            type: "error",
          });
          return;
        }
        const created = await res.json();
        setPackages((prev) => [created, ...prev]);
        showToast({
          title: "Package Published!",
          message: `"${created.title}" is now live on the website.`,
          type: "success",
        });
      }
      setEditingPkg(null);
      setActiveView("packages-view");
      await fetchAllData();
    } catch {
      showToast({
        title: "Network Error",
        message: "Could not reach backend API. Please try again.",
        type: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    if (confirmDelete.type === "package") {
      try {
        await fetch(`${API_BASE}/packages/${confirmDelete.item.id}`, { method: "DELETE", headers: admin?.token ? { Authorization: `Bearer ${admin.token}` } : {} });
      } catch {
        // fallback
      }
      setPackages((prev) => prev.filter((p) => p.id !== confirmDelete.item.id));
      showToast({
        title: "Package Deleted",
        message: `"${confirmDelete.item.title}" was removed.`,
        type: "success",
      });
    } else if (confirmDelete.type === "inquiry") {
      try {
        await fetch(`${API_BASE}/inquiries/${confirmDelete.item.id}`, { method: "DELETE", headers: admin?.token ? { Authorization: `Bearer ${admin.token}` } : {} });
      } catch {
        // fallback
      }
      setInquiries((prev) => prev.filter((i) => i.id !== confirmDelete.item.id));
      showToast({
        title: "Inquiry Removed",
        message: `Response from ${confirmDelete.item.name} deleted.`,
        type: "success",
      });
    } else if (confirmDelete.type === "review") {
      try {
        await fetch(`${API_BASE}/reviews/${confirmDelete.item.id}`, { method: "DELETE", headers: admin?.token ? { Authorization: `Bearer ${admin.token}` } : {} });
      } catch {
        // fallback
      }
      setReviews((prev) => prev.filter((r) => r.id !== confirmDelete.item.id));
      showToast({
        title: "Review Deleted",
        message: `Review by ${confirmDelete.item.name} removed.`,
        type: "success",
      });
    } else if (confirmDelete.type === "blog") {
      try {
        await fetch(`${API_BASE}/blogs/${confirmDelete.item.id}`, { method: "DELETE", headers: admin?.token ? { Authorization: `Bearer ${admin.token}` } : {} });
      } catch {
        // fallback
      }
      setBlogs((prev) => prev.filter((b) => b.id !== confirmDelete.item.id));
      showToast({
        title: "Article Deleted",
        message: `"${confirmDelete.item.title}" removed.`,
        type: "success",
      });
    }
    setConfirmDelete(null);
  };

  const handleSaveBlog = async (post) => {
    try {
      if (editingBlog) {
        const res = await fetch(`${API_BASE}/blogs/${post.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
          body: JSON.stringify(post),
        });
        const updated = res.ok ? await res.json() : post;
        setBlogs((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
        showToast({
          title: "Article Updated",
          message: `"${updated.title}" saved live.`,
          type: "success",
        });
      } else {
        const res = await fetch(`${API_BASE}/blogs`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
          body: JSON.stringify(post),
        });
        const created = res.ok ? await res.json() : post;
        setBlogs((prev) => [created, ...prev]);
        showToast({
          title: "Article Published",
          message: `"${created.title}" is now live on /blog.`,
          type: "success",
        });
      }
    } catch {
      showToast({
        title: "Sync Warning",
        message: "Saved locally (backend unreachable).",
        type: "error",
      });
    }
    setEditingBlog(null);
    setActiveView("blog-view");
  };

  const handleReviewStatus = async (rev, status) => {
    try {
      await fetch(`${API_BASE}/reviews/${rev.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
        body: JSON.stringify({ status }),
      });
    } catch {
      // fallback
    }
    setReviews((prev) =>
      prev.map((r) => (r.id === rev.id ? { ...r, status } : r))
    );
    showToast({
      title: status === "Approved" ? "Review Approved" : "Review Rejected",
      message:
        status === "Approved"
          ? `Review by ${rev.name} is now live on the Reviews page.`
          : `Review by ${rev.name} was rejected.`,
      type: status === "Approved" ? "success" : "error",
    });
  };

  const handleBookingStatus = async (id, newStatus) => {
    try {
      await fetch(`${API_BASE}/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {
      // fallback
    }
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
    if (selectedBooking?.id === id) {
      setSelectedBooking((prev) => ({ ...prev, status: newStatus }));
    }
    showToast({
      title: "Booking Updated",
      message: `Booking ${id} marked as ${newStatus}.`,
      type: "success",
    });
    fetchAllData();
  };

  const toggleInquiryStatus = async (inq) => {
    const nextStatus = inq.status === "Open" ? "Resolved" : "Open";
    try {
      await fetch(`${API_BASE}/inquiries/${inq.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...(admin?.token ? { Authorization: `Bearer ${admin.token}` } : {}) },
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch {
      // fallback
    }
    setInquiries((prev) =>
      prev.map((item) => (item.id === inq.id ? { ...item, status: nextStatus } : item))
    );
    showToast({
      title: "Status Updated",
      message: `Inquiry ${inq.id} marked as ${nextStatus}.`,
      type: "success",
    });
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = bookingFilter === "All" || b.status === bookingFilter;
    const matchesSearch =
      !bookingSearch.trim() ||
      b.traveler.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.packageName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.id.toLowerCase().includes(bookingSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-slate-900 flex">
      <AdminSidebar
        activeView={activeView}
        setActiveView={(v) => {
          if (v === "packages-add") setEditingPkg(null);
          if (v !== "bookings-detail") setSelectedBooking(null);
          setActiveView(v);
        }}
        onLogout={handleLogout}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        userRole={admin.role}
        userName={admin.name}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-emerald-100 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-emerald-50 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-slate-900 capitalize">
              {activeView === "inquiries"
                ? "Contact Responses"
                : activeView.replace("-", " ")}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                title="Notifications"
                className="relative p-2 rounded-xl border border-emerald-100 text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                    {notifications.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-emerald-100 shadow-2xl shadow-slate-900/15 z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-emerald-50/50">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      Notifications ({notifications.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-[11px] font-semibold text-emerald-700 hover:underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-6 text-center text-xs text-slate-500">
                        All caught up! No pending bookings, inquiries, or reviews.
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            setActiveView(n.targetView);
                            setNotifOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-emerald-50/50 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{n.title}</p>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">{n.subtitle}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${n.badgeClass}`}>
                            {n.type}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={fetchAllData}
              title="Sync with Backend"
              className="p-2 rounded-xl border border-emerald-100 text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingPkg(null);
                setActiveView("packages-add");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Package
            </button>

            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                {admin.name.charAt(0)}
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-bold text-slate-900">{admin.name}</p>
                <p className="text-[11px] text-emerald-600 font-medium">{admin.role}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-7">
          {activeView === "overview" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: "Total Packages",
                    value: packages.length,
                    icon: Package,
                    sub: "Live backend catalog",
                  },
                  {
                    label: "Total Bookings",
                    value: bookings.length,
                    icon: CalendarCheck,
                    sub: `${bookings.filter((b) => b.status === "Pending").length} pending approval`,
                  },
                  {
                    label: "Total Revenue",
                    value: `PKR ${(analytics.totalRevenue / 1000).toFixed(0)}K`,
                    icon: DollarSign,
                    sub: "Confirmed & pipeline",
                  },
                  {
                    label: "Contact Responses",
                    value: inquiries.filter((i) => i.status === "Open").length,
                    icon: MessageSquare,
                    sub: `${inquiries.length} total inquiries`,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </span>
                        <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <p className="font-display text-3xl font-extrabold text-slate-900">
                        {stat.value}
                      </p>
                      <p className="text-xs text-emerald-700 font-medium mt-1">{stat.sub}</p>
                    </div>
                  );
                })}
              </div>

              <AdminAnalytics
                monthlyMetrics={analytics.monthlyMetrics}
                packages={packages}
                bookings={bookings}
                analytics={analytics}
              />

              <AdminPackagesTable
                packages={packages}
                onAddNew={() => {
                  setEditingPkg(null);
                  setActiveView("packages-add");
                }}
                onEdit={(pkg) => {
                  setEditingPkg(pkg);
                  setActiveView("packages-add");
                }}
                onRequestDelete={(pkg) => setConfirmDelete({ type: "package", item: pkg })}
              />
            </>
          )}
          {activeView === "revenue" && (
            <AdminRevenueView
              analytics={analytics}
              bookings={bookings}
              packages={packages}
            />
          )}
          {activeView === "packages-view" && (
            <AdminPackagesTable
              packages={packages}
              onAddNew={() => {
                setEditingPkg(null);
                setActiveView("packages-add");
              }}
              onEdit={(pkg) => {
                setEditingPkg(pkg);
                setActiveView("packages-add");
              }}
              onRequestDelete={(pkg) => setConfirmDelete({ type: "package", item: pkg })}
            />
          )}
          {activeView === "packages-categories" && (
            <AdminCategoriesManager
              categories={categories}
              onAddCategory={handleAddCategory}
              onDeleteCategory={handleDeleteCategory}
              canDelete={admin.role === "Super Admin"}
            />
          )}

          {activeView === "packages-add" && (
            <AdminPackageForm
              key={editingPkg?.id || "new"}
              initialData={editingPkg}
              categories={categories}
              onSave={handleSavePackage}
              onCancel={() => {
                setEditingPkg(null);
                setActiveView("packages-view");
              }}
            />
          )}
          {activeView === "bookings-all" && (
            <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Manage Bookings ({filteredBookings.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click View Details on any booking to open full traveler receipt &amp; schedule
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={bookingSearch}
                      onChange={(e) => setBookingSearch(e.target.value)}
                      placeholder="Search by ID, traveler, or tour..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setBookingFilter(st)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          bookingFilter === st
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-emerald-400"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-emerald-50/70 text-[11px] font-bold uppercase tracking-wider text-emerald-800 border-b border-emerald-100">
                      <th className="py-3.5 px-6">Booking ID</th>
                      <th className="py-3.5 px-4">Traveler</th>
                      <th className="py-3.5 px-4">Tour Package</th>
                      <th className="py-3.5 px-4">Date &amp; Guests</th>
                      <th className="py-3.5 px-4">Total</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-6 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-emerald-50/30 transition-colors">
                        <td className="py-4 px-6 font-mono text-xs font-bold text-emerald-700">
                          {b.id}
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-900">{b.traveler}</p>
                          <p className="text-xs text-slate-500">{b.phone}</p>
                        </td>
                        <td className="py-4 px-4 text-xs font-medium text-slate-700">
                          {b.packageName}
                        </td>
                        <td className="py-4 px-4 text-xs text-slate-600 whitespace-nowrap">
                          {b.date} • {b.guests} Guests
                        </td>
                        <td className="py-4 px-4 font-display font-bold text-slate-900 whitespace-nowrap">
                          PKR {(Number(b.amount) || 0).toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            value={b.status}
                            onChange={(e) => handleBookingStatus(b.id, e.target.value)}
                            className={`px-3 py-1 rounded-full border text-xs font-bold cursor-pointer focus:outline-none ${
                              statusBadge[b.status] || ""
                            }`}
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBooking(b);
                              setActiveView("bookings-detail");
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeView === "bookings-detail" && (
            <AdminBookingDetail
              booking={selectedBooking}
              onBack={() => setActiveView("bookings-all")}
              onStatusChange={handleBookingStatus}
            />
          )}
          {activeView === "blog-view" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Blog Articles ({blogs.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Create, edit, and publish travel guides to /blog
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingBlog(null);
                    setActiveView("blog-add");
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Write New Post
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {blogs.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-3xl overflow-hidden bg-white border border-emerald-100 shadow-sm flex flex-col justify-between"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {post.category} • {post.date}
                        </span>
                        <h3 className="font-display text-base font-bold text-slate-900 mt-1 line-clamp-2">
                          {post.title}
                        </h3>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBlog(post);
                            setActiveView("blog-add");
                          }}
                          className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                        >
                          Edit Article
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete({ type: "blog", item: post })}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="Delete article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === "blog-add" && (
            <AdminBlogEditor
              key={editingBlog?.id || "new-blog"}
              initialData={editingBlog}
              onSave={handleSaveBlog}
              onCancel={() => {
                setEditingBlog(null);
                setActiveView("blog-view");
              }}
            />
          )}
          {activeView === "reviews" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Reviews Moderation ({reviews.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Accept or reject traveler reviews — approved reviews publish live to /reviews
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["All", "Pending", "Approved", "Rejected"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setReviewFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        reviewFilter === st
                          ? "bg-emerald-600 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {reviews
                  .filter((r) => reviewFilter === "All" || r.status === reviewFilter)
                  .map((rev) => (
                    <div
                      key={rev.id}
                      className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-sm space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-1 text-amber-400 mb-1">
                              {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                              ))}
                            </div>
                            <h3 className="font-display text-lg font-bold text-slate-900">
                              {rev.name}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {rev.city} • {rev.trip}
                            </p>
                          </div>

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold border ${
                              rev.status === "Approved"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : rev.status === "Rejected"
                                ? "bg-rose-50 text-rose-700 border-rose-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            {rev.status}
                          </span>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl">
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleReviewStatus(rev, "Approved")}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReviewStatus(rev, "Rejected")}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-colors cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setConfirmDelete({ type: "review", item: rev })}
                          aria-label="Delete review"
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
          {activeView === "inquiries" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Contact Page Responses ({inquiries.length})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Live submissions synced from the Contact page inquiry form
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-sm space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-emerald-700">
                          {inq.id} • {inq.tripType}
                        </span>
                        <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                          {inq.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {inq.email} {inq.phone ? `• ${inq.phone}` : ""}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          inq.status === "Resolved"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-emerald-700">
                      Destination: {inq.destination}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl">
                      {inq.message}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => toggleInquiryStatus(inq)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {inq.status === "Open" ? "Mark Resolved" : "Reopen Inquiry"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete({ type: "inquiry", item: inq })}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        aria-label="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <ConfirmModal
        open={Boolean(confirmDelete)}
        title={
          confirmDelete?.type === "package"
            ? "Delete Tour Package?"
            : "Delete Contact Response?"
        }
        message={
          confirmDelete?.type === "package"
            ? `Are you sure you want to permanently remove "${confirmDelete?.item?.title}"?`
            : `Are you sure you want to delete the inquiry from ${confirmDelete?.item?.name}?`
        }
        confirmLabel="Yes, Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

export default Dashboard;
