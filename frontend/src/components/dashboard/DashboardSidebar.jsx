import { LayoutDashboard, Package, CalendarCheck, Users, Compass } from "lucide-react";

const menuItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "packages", label: "Tour Packages", icon: Package },
  { id: "bookings", label: "Bookings", icon: CalendarCheck },
];

function DashboardSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="rounded-2xl bg-[#050E26] text-white p-5 shadow-xl border border-blue-900/60 lg:sticky lg:top-24">
        <div className="flex items-center gap-2.5 pb-5 mb-5 border-b border-blue-900/60">
          <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-white leading-none">PakVista Admin</p>
            <p className="text-[11px] text-sky-400 mt-1">Management Panel</p>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-2 overflow-x-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-950/40"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block mt-8 p-4 rounded-xl bg-[#0A1938] border border-blue-900/60">
          <div className="flex items-center gap-2 text-sky-400 text-xs font-bold">
            <Users className="w-4 h-4" />
            Season Status
          </div>
          <p className="text-xs text-blue-100 mt-2 leading-relaxed">
            Northern Pakistan peak season is active. 18 departures scheduled this week.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
