import { Wallet, CalendarCheck, Package, Users, TrendingUp } from "lucide-react";

function StatsCards({ packageCount, bookingCount }) {
  const stats = [
    {
      label: "Total Revenue",
      value: "PKR 1.84M",
      trend: "+18.4%",
      icon: Wallet,
    },
    {
      label: "Active Bookings",
      value: bookingCount,
      trend: "+12.1%",
      icon: CalendarCheck,
    },
    {
      label: "Tour Packages",
      value: packageCount,
      trend: "+4 New",
      icon: Package,
    },
    {
      label: "Total Travelers",
      value: "1,280",
      trend: "+22.5%",
      icon: Users,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="p-6 rounded-2xl bg-white dark:bg-[#0A1938] border border-blue-100 dark:border-blue-900/60 shadow-sm hover:shadow-xl hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-xl bg-[#EEF4FF] dark:bg-blue-600/20 text-blue-600 dark:text-sky-400 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-sky-300 text-xs font-bold">
                <TrendingUp className="w-3 h-3" />
                {stat.trend}
              </span>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-blue-200">
                {stat.label}
              </p>
              <p className="text-2xl font-extrabold text-[#050E26] dark:text-white mt-1">
                {stat.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
