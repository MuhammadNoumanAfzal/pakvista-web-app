import { useState } from "react";
import { BarChart3, TrendingUp } from "lucide-react";

function AdminAnalytics({ monthlyMetrics = [], packages = [] }) {
  const [metricMode, setMetricMode] = useState("revenue");
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const maxVal = Math.max(
    ...monthlyMetrics.map((m) => (metricMode === "revenue" ? m.revenue : m.bookings)),
    1
  );

  // Category distribution from active packages
  const categoryCounts = packages.reduce((acc, pkg) => {
    const cat = pkg.category || "Other";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const totalPkgs = Math.max(packages.length, 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
              <TrendingUp className="w-3.5 h-3.5" />
              Live Performance
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
              {metricMode === "revenue"
                ? "Monthly Revenue (PKR)"
                : "Monthly Bookings Trend"}
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-emerald-50 border border-emerald-100 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMetricMode("revenue")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                metricMode === "revenue"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-emerald-800 hover:text-emerald-950"
              }`}
            >
              Revenue
            </button>
            <button
              type="button"
              onClick={() => setMetricMode("bookings")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                metricMode === "bookings"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-emerald-800 hover:text-emerald-950"
              }`}
            >
              Bookings
            </button>
          </div>
        </div>
        <div className="h-60 flex items-end justify-between gap-3 sm:gap-5 pt-8 px-2 border-b border-slate-100">
          {monthlyMetrics.map((item, idx) => {
            const val = metricMode === "revenue" ? item.revenue : item.bookings;
            const heightPct = Math.max(Math.round((val / maxVal) * 100), 10);
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={item.month}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
              >
                <div
                  className={`absolute -top-9 z-10 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold whitespace-nowrap shadow-lg transition-all duration-200 pointer-events-none ${
                    isHovered ? "opacity-100 -translate-y-1" : "opacity-0 translate-y-1"
                  }`}
                >
                  {metricMode === "revenue"
                    ? `PKR ${(item.revenue / 1000).toFixed(0)}K`
                    : `${item.bookings} Bookings`}
                </div>
                <div className="w-full max-w-[44px] h-full flex items-end">
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-xl transition-all duration-500 ${
                      isHovered
                        ? "bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-lg shadow-emerald-500/30"
                        : "bg-gradient-to-t from-emerald-500/85 to-emerald-300/85"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-3 sm:gap-5 px-2">
          {monthlyMetrics.map((item, idx) => (
            <span
              key={item.month}
              className={`flex-1 text-center text-xs font-bold transition-colors ${
                hoveredIdx === idx ? "text-emerald-700" : "text-slate-400"
              }`}
            >
              {item.month}
            </span>
          ))}
        </div>
      </div>
      <div className="lg:col-span-4 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 flex flex-col justify-between space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
            <BarChart3 className="w-3.5 h-3.5" />
            Catalog Mix
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
            Packages by Category
          </h3>
        </div>

        <div className="space-y-4">
          {Object.entries(categoryCounts).map(([cat, count]) => {
            const pct = Math.round((count / totalPkgs) * 100);
            return (
              <div key={cat} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700">{cat}</span>
                  <span className="text-emerald-700 font-bold">
                    {count} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-emerald-50 overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-500"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400 pt-3 border-t border-slate-100">
          Hover any monthly bar to inspect exact PKR revenue or booking volume.
        </p>
      </div>
    </div>
  );
}

export default AdminAnalytics;
