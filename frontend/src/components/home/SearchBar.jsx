import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Calendar, Users, Search, Compass } from "lucide-react";

const quickLinks = [
  { label: "Hunza Valley", id: "hunza-attabad-lake" },
  { label: "Skardu & Deosai", id: "skardu-shangrila-deosai" },
  { label: "Fairy Meadows", id: "fairy-meadows-nanga-parbat" },
  { label: "Swat & Kalam", id: "swat-malam-jabba-kalam" },
  { label: "Neelum Valley", id: "neelum-valley-arang-kel" },
];

function SearchBar() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("Any Duration");
  const [guests, setGuests] = useState(2);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("q", destination.trim());
    if (duration && duration !== "Any Duration") params.set("duration", duration);
    if (guests) params.set("guests", String(guests));
    const qs = params.toString();
    navigate(qs ? `/packages?${qs}` : "/packages");
  };

  return (
    <section className="relative z-20 -mt-12 pb-6 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="rounded-3xl bg-white/95 dark:bg-[#0A1938]/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/70 shadow-2xl shadow-blue-950/15 p-3 sm:p-4"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-0 items-center lg:divide-x lg:divide-slate-200/80 dark:lg:divide-slate-700/70">
            <div className="lg:col-span-4 flex items-center gap-3.5 px-4 py-2.5 rounded-2xl lg:rounded-none hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Destination
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where to? (Hunza, Skardu...)"
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-slate-50 placeholder:text-slate-400 focus:outline-none mt-0.5"
                />
              </div>
            </div>
            <div className="lg:col-span-3 flex items-center gap-3.5 px-4 py-2.5 rounded-2xl lg:rounded-none hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 dark:text-slate-50 focus:outline-none mt-0.5 cursor-pointer"
                >
                  <option className="text-slate-900">Any Duration</option>
                  <option className="text-slate-900">3 Days / 2 Nights</option>
                  <option className="text-slate-900">4 Days / 3 Nights</option>
                  <option className="text-slate-900">5 Days / 4 Nights</option>
                  <option className="text-slate-900">6+ Days Expedition</option>
                </select>
              </div>
            </div>
            <div className="lg:col-span-3 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl lg:rounded-none hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Travelers
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {guests} {guests === 1 ? "Guest" : "Guests"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm hover:border-sky-500 hover:text-sky-500 transition-colors cursor-pointer"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  aria-label="Increase guests"
                  className="w-7 h-7 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm hover:border-sky-500 hover:text-sky-500 transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            <div className="lg:col-span-2 lg:pl-4">
              <button type="submit" className="btn-primary w-full !py-3.5">
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-semibold text-slate-500 dark:text-slate-400 mr-1">
            <Compass className="w-3.5 h-3.5 text-sky-500" />
            Trending:
          </span>
          {quickLinks.map((item) => (
            <Link
              key={item.id}
              to={`/packages/${item.id}`}
              className="px-3 py-1 rounded-full bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SearchBar;
