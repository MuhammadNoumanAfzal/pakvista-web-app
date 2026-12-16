import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  ChevronDown,
  DollarSign,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  PlusCircle,
  Star,
  Table2,
  X,
} from "lucide-react";
import pakvistaLogo from "../../assets/pakvista-logo.jpg";

function AdminSidebar({
  activeView,
  setActiveView,
  onLogout,
  mobileOpen,
  setMobileOpen,
  userRole = "Super Admin",
  userName = "Admin",
}) {
  const [packagesOpen, setPackagesOpen] = useState(true);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  const canManageTours = userRole === "Super Admin" || userRole === "Tour Manager";
  const canManageContent = userRole === "Super Admin" || userRole === "Content Editor";
  const canViewRevenue = userRole === "Super Admin";

  const selectView = (view) => {
    setActiveView(view);
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-white border-r border-emerald-100 flex flex-col justify-between transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src={pakvistaLogo}
                alt="PakVista"
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-emerald-500/25"
              />
              <div>
                <p className="font-display text-lg font-extrabold text-slate-900 leading-none">
                  Pak<span className="text-emerald-600">Vista</span>
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mt-0.5">
                  {userRole}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="space-y-1.5">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Main Menu
            </p>
            <button
              type="button"
              onClick={() => selectView("overview")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeView === "overview"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            {canManageTours && (
              <div>
                <button
                  type="button"
                  onClick={() => setPackagesOpen((v) => !v)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView.startsWith("packages")
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Package className="w-4 h-4" />
                  <span>Packages</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    packagesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {packagesOpen && (
                <div className="mt-1 ml-4 pl-3 border-l-2 border-emerald-100 space-y-1">
                  <button
                    type="button"
                    onClick={() => selectView("packages-view")}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeView === "packages-view"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    <span>View Packages</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectView("packages-add")}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeView === "packages-add"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Package</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectView("packages-categories")}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeView === "packages-categories"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Categories</span>
                  </button>
                </div>
              )}
            </div>
            )}
            {canManageTours && (
              <div>
                <button
                  type="button"
                  onClick={() => setBookingsOpen((v) => !v)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView.startsWith("bookings")
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <span className="flex items-center gap-3">
                  <CalendarCheck className="w-4 h-4" />
                  <span>Bookings</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    bookingsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {bookingsOpen && (
                <div className="mt-1 ml-4 pl-3 border-l-2 border-emerald-100 space-y-1">
                  <button
                    type="button"
                    onClick={() => selectView("bookings-all")}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeView === "bookings-all"
                        ? "bg-emerald-600 text-white"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" />
                    <span>All Bookings</span>
                  </button>
                </div>
              )}
            </div>
            )}
            {canViewRevenue && (
              <button
                type="button"
                onClick={() => selectView("revenue")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView === "revenue"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>Revenue</span>
              </button>
            )}
            {canManageContent && (
              <button
                type="button"
                onClick={() => selectView("blog-view")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView.startsWith("blog")
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Blog &amp; Editor</span>
              </button>
            )}
            {canManageContent && (
              <button
                type="button"
                onClick={() => selectView("reviews")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView === "reviews"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <Star className="w-4 h-4" />
                <span>Reviews</span>
              </button>
            )}
            {canManageTours && (
              <button
                type="button"
                onClick={() => selectView("inquiries")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeView === "inquiries"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact Responses</span>
              </button>
            )}
          </nav>
        </div>
        <div className="p-4 border-t border-emerald-100 space-y-1.5">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Live Website</span>
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;
