import { useState } from "react";
import {
  TrendingUp,
  CalendarCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const TABS = [
  { id: "revenue", label: "Revenue", icon: TrendingUp },
  { id: "bookings", label: "Bookings", icon: CalendarCheck },
  { id: "categories", label: "Categories", icon: Layers },
];

function AdminAnalytics({ monthlyMetrics = [], packages = [], bookings = [], analytics = {} }) {
  const [activeTab, setActiveTab] = useState("revenue");
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const data =
    monthlyMetrics.length > 0
      ? monthlyMetrics
      : [
          { month: "Jul", revenue: 280000, bookings: 7 },
          { month: "Aug", revenue: 420000, bookings: 11 },
          { month: "Sep", revenue: 350000, bookings: 9 },
          { month: "Oct", revenue: 510000, bookings: 14 },
          { month: "Nov", revenue: 465000, bookings: 12 },
          { month: "Dec", revenue: 681500, bookings: 18 },
        ];

  const tabIndex = TABS.findIndex((t) => t.id === activeTab);
  const cycleTab = (dir) => {
    const next = (tabIndex + dir + TABS.length) % TABS.length;
    setActiveTab(TABS[next].id);
  };

  // SVG chart dimensions
  const width = 680;
  const height = 240;
  const padL = 56;
  const padR = 44;
  const padT = 24;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxRev = Math.max(...data.map((d) => d.revenue || 0), 100000);
  const maxBook = Math.max(...data.map((d) => d.bookings || 0), 5);
  const maxY = activeTab === "bookings" ? maxBook : maxRev;

  const points = data.map((d, i) => {
    const val = activeTab === "bookings" ? d.bookings || 0 : d.revenue || 0;
    const x = padL + (data.length > 1 ? (i / (data.length - 1)) * plotW : plotW / 2);
    const y = padT + plotH - (val / maxY) * plotH;
    return { ...d, val, x, y };
  });

  // Smooth cubic bezier path
  const linePath = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = points[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, "");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padT + plotH} L ${points[0].x} ${padT + plotH} Z`
      : "";

  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  // Category counts
  const categoryCounts = packages.reduce((acc, pkg) => {
    const cat = pkg.category || "Other";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const totalPkgs = Math.max(packages.length, 1);

  const pendingBookings = bookings.filter((b) => b.status === "Pending").length;
  const confirmedBookings = bookings.filter(
    (b) => b.status === "Confirmed" || b.status === "Completed"
  ).length;
  const successRate = bookings.length
    ? Math.round((confirmedBookings / bookings.length) * 100)
    : 100;

  const confirmedRev = analytics.confirmedRevenue || 0;
  const pendingRev = analytics.pendingRevenue || 0;
  const totalRev = Math.max(confirmedRev + pendingRev, 1);
  const hovered = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Interactive Trajectory Line/Area Chart */}
      <div className="lg:col-span-8 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 flex flex-col justify-between space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-8 rounded-full bg-emerald-600" />
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 leading-tight">
                Revenue &amp; Bookings Trajectory
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Interactive monthly performance overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => cycleTab(-1)}
              aria-label="Previous metric"
              className="w-8 h-8 rounded-full border border-slate-200 text-slate-500 hover:border-emerald-500 hover:text-emerald-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="inline-flex p-1 rounded-2xl bg-slate-100/90 border border-slate-200/70">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-white text-emerald-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => cycleTab(1)}
              aria-label="Next metric"
              className="w-8 h-8 rounded-full border border-slate-200 text-slate-500 hover:border-emerald-500 hover:text-emerald-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {activeTab === "categories" ? (
          <div className="py-6 space-y-4">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const pct = Math.round((count / totalPkgs) * 100);
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700">{cat}</span>
                    <span className="text-emerald-700 font-bold">
                      {count} packages ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-emerald-50 overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all duration-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-64 overflow-visible select-none"
            >
              <defs>
                <linearGradient id="pakvistaAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines & Dual Y-Axis Labels */}
              {yTicks.map((t) => {
                const y = padT + plotH - t * plotH;
                const leftLabel =
                  activeTab === "bookings"
                    ? `${Math.round(maxBook * t)}`
                    : `PKR ${Math.round((maxRev * t) / 1000)}K`;
                const rightLabel = `${Math.round(maxBook * t)} trips`;
                return (
                  <g key={t}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={width - padR}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-medium"
                    >
                      {leftLabel}
                    </text>
                    <text
                      x={width - padR + 8}
                      y={y + 4}
                      textAnchor="start"
                      className="fill-slate-400 text-[10px] font-medium"
                    >
                      {rightLabel}
                    </text>
                  </g>
                );
              })}

              {/* Area Fill */}
              <path d={areaPath} fill="url(#pakvistaAreaGrad)" />

              {/* Smooth Trajectory Line */}
              <path
                d={linePath}
                fill="none"
                stroke="#059669"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Hover Vertical Guide */}
              {hovered && (
                <line
                  x1={hovered.x}
                  y1={padT}
                  x2={hovered.x}
                  y2={padT + plotH}
                  stroke="#10b981"
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />
              )}

              {/* Interactive Data Nodes & X-Axis Labels */}
              {points.map((pt, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <g
                    key={pt.month}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={pt.x - 24}
                      y={padT}
                      width="48"
                      height={plotH + 24}
                      fill="transparent"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 7 : 4.5}
                      fill={isHovered ? "#059669" : "#ffffff"}
                      stroke="#059669"
                      strokeWidth={isHovered ? 3 : 2.5}
                      className="transition-all duration-150"
                    />
                    <text
                      x={pt.x}
                      y={height - 8}
                      textAnchor="middle"
                      className={`text-[11px] font-semibold ${
                        isHovered ? "fill-emerald-700" : "fill-slate-400"
                      }`}
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Dark Floating Tooltip (matching screenshot) */}
            {hovered && (
              <div
                style={{
                  left: `${Math.min(Math.max((hovered.x / width) * 100, 14), 86)}%`,
                  top: `${Math.max((hovered.y / height) * 100 - 28, 4)}%`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 z-20 rounded-xl bg-slate-950 text-white px-3.5 py-2.5 shadow-xl border border-slate-800 min-w-[150px]"
              >
                <p className="text-xs font-bold text-emerald-400 mb-1">{hovered.month} 2026</p>
                <div className="space-y-0.5 text-[11px]">
                  <p className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-emerald-400 inline-block" />
                    Revenue: <span className="font-bold">PKR {hovered.revenue.toLocaleString()}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-2 h-2 rounded-xs bg-white inline-block" />
                    Volume: <span className="font-bold">{hovered.bookings} bookings</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bottom Summary Strip */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Pakistani Rupee (PKR)</span>
            <span>•</span>
            <span>
              Total Bookings: <strong className="text-slate-900">{bookings.length}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
              Avg Booking: PKR {(analytics.avgBookingValue || 0).toLocaleString()}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">
              {successRate}% Confirmed
            </span>
          </div>
        </div>
      </div>

      {/* Right: Operations Health & Revenue Mix Card */}
      <div className="lg:col-span-4 bg-white rounded-3xl border border-emerald-100 shadow-sm p-6 sm:p-7 flex flex-col justify-between space-y-6">
        <div className="space-y-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                Operations Health
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time booking &amp; revenue status
              </p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
              LIVE
            </span>
          </div>

          <div
            className={`p-4 rounded-2xl border flex items-center gap-3 ${
              pendingBookings > 0
                ? "bg-amber-50/70 border-amber-200 text-amber-900"
                : "bg-emerald-50/70 border-emerald-200 text-emerald-900"
            }`}
          >
            {pendingBookings > 0 ? (
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            )}
            <div>
              <p className="text-xs font-bold">
                {pendingBookings} Pending {pendingBookings === 1 ? "Booking" : "Bookings"}
              </p>
              <p className="text-[11px] opacity-80">
                {pendingBookings > 0
                  ? "Awaiting confirmation in Bookings tab"
                  : "All customer bookings are handled"}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600">Confirmed Revenue</span>
                <span className="text-emerald-700 font-bold">
                  PKR {confirmedRev.toLocaleString()}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  style={{ width: `${Math.round((confirmedRev / totalRev) * 100)}%` }}
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600">Pending Revenue</span>
                <span className="text-amber-600 font-bold">
                  PKR {pendingRev.toLocaleString()}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  style={{ width: `${Math.round((pendingRev / totalRev) * 100)}%` }}
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Active Tour Categories
          </p>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-semibold"
              >
                {cat} ({count})
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;
