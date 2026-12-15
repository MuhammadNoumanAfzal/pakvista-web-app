import { useState } from "react";

const statusStyles = {
  Confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-sky-300",
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
  Completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300",
};

function BookingsTable({ bookings }) {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0A1938] border border-blue-100 dark:border-blue-900/60 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-blue-100 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#050E26] dark:text-white">
            Recent Bookings
          </h2>
          <p className="text-xs text-neutral-700 dark:text-blue-200 mt-0.5">
            Track customer reservations and payment status
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", "Confirmed", "Pending", "Completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filter === tab
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[#F3F7FF] dark:bg-[#050E26] text-black dark:text-blue-100 hover:bg-blue-100 dark:hover:bg-blue-900/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F3F7FF] dark:bg-[#050E26] text-xs font-bold uppercase tracking-wider text-[#050E26] dark:text-sky-400">
              <th className="py-3.5 px-6">Booking ID</th>
              <th className="py-3.5 px-6">Traveler</th>
              <th className="py-3.5 px-6">Tour Package</th>
              <th className="py-3.5 px-6">Date</th>
              <th className="py-3.5 px-6">Guests</th>
              <th className="py-3.5 px-6">Amount</th>
              <th className="py-3.5 px-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-50 dark:divide-blue-900/50 text-sm">
            {filtered.map((booking) => (
              <tr
                key={booking.id}
                className="hover:bg-[#F8FBFF] dark:hover:bg-[#081636] transition-colors"
              >
                <td className="py-4 px-6 font-bold text-blue-600 dark:text-sky-400">
                  {booking.id}
                </td>
                <td className="py-4 px-6 font-semibold text-black dark:text-white">
                  {booking.traveler}
                </td>
                <td className="py-4 px-6 text-black dark:text-blue-100">
                  {booking.packageName}
                </td>
                <td className="py-4 px-6 text-neutral-800 dark:text-blue-200">
                  {booking.date}
                </td>
                <td className="py-4 px-6 font-medium text-black dark:text-white">
                  {booking.guests}
                </td>
                <td className="py-4 px-6 font-bold text-[#050E26] dark:text-white">
                  {booking.amount}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      statusStyles[booking.status]
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingsTable;
