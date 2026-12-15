import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import pakvistaLogo from "../../assets/pakvista-logo.jpg";
import { useToast } from "../../context/ToastContext";

function AdminLogin({ onLoginSuccess }) {
  const { showToast } = useToast();
  const [email, setEmail] = useState("admin@pakvista.com");
  const [password, setPassword] = useState("admin123");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === "admin@pakvista.com" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "pakvista_admin_auth",
        JSON.stringify({ email, name: "Salman Karim", role: "Super Admin" })
      );
      showToast({
        title: "Welcome Back!",
        message: "Signed in to PakVista Admin Dashboard.",
        type: "success",
      });
      onLoginSuccess({ email, name: "Salman Karim", role: "Super Admin" });
    } else {
      showToast({
        title: "Invalid Credentials",
        message: "Please use admin@pakvista.com and admin123.",
        type: "error",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-emerald-100 shadow-2xl shadow-emerald-900/10 p-8 sm:p-10 space-y-7">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2.5">
            <img
              src={pakvistaLogo}
              alt="PakVista"
              className="w-11 h-11 rounded-xl object-cover ring-2 ring-emerald-500/30"
            />
            <span className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">
              Pak<span className="text-emerald-600">Vista</span>
            </span>
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Sign in to Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage tour packages, bookings, and traveler inquiries
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                placeholder="admin@pakvista.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 cursor-pointer"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Sign In to Admin
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-100 text-center text-xs text-emerald-800 space-y-0.5">
          <p className="font-semibold">Demo Admin Credentials</p>
          <p>
            Email: <span className="font-mono font-bold">admin@pakvista.com</span> • Pass:{" "}
            <span className="font-mono font-bold">admin123</span>
          </p>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors"
          >
            ← Back to PakVista Website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
