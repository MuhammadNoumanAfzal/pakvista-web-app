import { ArrowUpRight, CheckCircle2, Clock, DollarSign, TrendingUp } from "lucide-react";
import AdminAnalytics from "./AdminAnalytics";

function AdminRevenueView({ analytics, bookings, packages }) {
  const confirmedRevenue = analytics?.confirmedRevenue || 0;
  const pendingRevenue = analytics?.pendingRevenue || 0;
  const avgBookingValue = analytics?.avgBookingValue || 0;
  const totalRevenue = analytics?.totalRevenue || 0;

  // Group revenue by package
  const byPackage = bookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((acc, b) => {
      const key = b.packageName;
      if (!acc[key]) acc[key] = { name: key, bookings: 0, guests: 0, revenue: 0 };
      acc[key].bookings += 1;
      acc[key].guests += Number(b.guests) || 0;
      acc[key].revenue += Number(b.amount) || 0;
      return acc;
    }, {});

  const topPackages = Object.values(byPackage).sort((a, b) => b.revenue - a.revenue);

  return (
    <div className="space-y-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            label: "Total Revenue",
            value: `PKR ${totalRevenue.toLocaleString()}`,
            icon: DollarSign,
            sub: "+18.4% vs last month",
          },
          {
            label: "Confirmed Revenue",
            value: `PKR ${confirmedRevenue.toLocaleString()}`,
            icon: CheckCircle2,
            sub: "Verified & completed",
          },
          {
            label: "Pending Pipeline",
            value: `PKR ${pendingRevenue.toLocaleString()}`,
            icon: Clock,
            sub: "Awaiting confirmation",
          },
          {
            label: "Avg. Booking Value",
            value: `PKR ${avgBookingValue.toLocaleString()}`,
            icon: TrendingUp,
            sub: "Per traveler order",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="p-6 rounded-3xl bg-white border border-emerald-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {card.label}
                </span>
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
              </div>
              <p className="font-display text-2xl font-extrabold text-slate-900">
                {card.value}
              </p>
              <p className="text-xs text-emerald-700 font-medium mt-1 inline-flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {card.sub}
              </p>
            </div>
          );
        })}
      </div>
      <AdminAnalytics
        monthlyMetrics={analytics?.monthlyMetrics || []}
        packages={packages}
      />
      <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Revenue by Tour Package
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Live breakdown of earnings across booked Pakistan itineraries
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-50/70 text-[11px] font-bold uppercase tracking-wider text-emerald-800 border-b border-emerald-100">
                <th className="py-3.5 px-6">Tour Package</th>
                <th className="py-3.5 px-4">Bookings</th>
                <th className="py-3.5 px-4">Total Guests</th>
                <th className="py-3.5 px-6 text-right">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {topPackages.map((row) => (
                <tr key={row.name} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900">{row.name}</td>
                  <td className="py-4 px-4 text-slate-600">{row.bookings}</td>
                  <td className="py-4 px-4 text-slate-600">{row.guests}</td>
                  <td className="py-4 px-6 text-right font-display font-bold text-emerald-700">
                    PKR {row.revenue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminRevenueView;
