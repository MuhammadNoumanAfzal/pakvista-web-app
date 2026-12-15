import {
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  MapPin,
  Phone,
  Printer,
  Users,
} from "lucide-react";

const statusBadge = {
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-sky-50 text-sky-700 border-sky-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

function AdminBookingDetail({ booking, onBack, onStatusChange }) {
  if (!booking) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Bookings
        </button>

        <div className="flex items-center gap-3">
          <select
            value={booking.status}
            onChange={(e) => onStatusChange(booking.id, e.target.value)}
            className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer focus:outline-none ${
              statusBadge[booking.status] || ""
            }`}
          >
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Booking #{booking.id}
              </span>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 mt-3">
                {booking.packageName}
              </h2>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">
                Total Amount
              </p>
              <p className="font-display text-3xl font-extrabold text-emerald-700">
                PKR {(Number(booking.amount) || 0).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                Departure Date
              </p>
              <p className="text-sm font-bold text-slate-900">{booking.date}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                Pickup Time Slot
              </p>
              <p className="text-sm font-bold text-slate-900">
                {booking.pickupTime || "06:00 AM — Islamabad (F-7)"}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                Travelers
              </p>
              <p className="text-sm font-bold text-slate-900">{booking.guests} Guests</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                Rate Breakdown
              </p>
              <p className="text-sm font-bold text-slate-900">
                PKR{" "}
                {(
                  Number(booking.pricePerPerson) ||
                  Math.round((Number(booking.amount) || 0) / Math.max(booking.guests || 1, 1))
                ).toLocaleString()}{" "}
                × {booking.guests}
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 space-y-5">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Traveler Information
          </h3>

          <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-display font-bold text-lg flex items-center justify-center">
              {booking.traveler?.charAt(0) || "G"}
            </div>
            <div>
              <p className="font-bold text-slate-900">{booking.traveler}</p>
              <p className="text-xs text-slate-500">Primary Guest</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <a
              href={`tel:${booking.phone}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/60 text-slate-800 hover:bg-emerald-50 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{booking.phone || "+92 300 0000000"}</span>
            </a>

            <a
              href={`mailto:${booking.email}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/60 text-slate-800 hover:bg-emerald-50 transition-colors"
            >
              <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium truncate">
                {booking.email || "guest@example.com"}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminBookingDetail;
