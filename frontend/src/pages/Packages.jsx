import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  Clock,
  MapPin,
  Star,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Search,
  ShoppingBag,
  Compass,
  Sun,
  CloudSnow,
  Leaf,
  Flower2,
  ShieldCheck,
  Car,
  Hotel,
  Headphones,
} from "lucide-react";
import { packagesData } from "../data/packagesData";

const categories = [
  "All",
  "Family Holidays",
  "Adventure & Camping",
  "Mountain Treks",
  "Honeymoon Escapes",
  "4x4 Road Trips",
];

// Vibrant sunlit greenery & waterfall valley backdrops
const heroBackdrops = [
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1280&q=75&fm=webp",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1280&q=75&fm=webp",
];

const seasons = [
  {
    id: "spring",
    name: "Spring Blossom",
    months: "March – May",
    temp: "12°C – 22°C",
    icon: Flower2,
    valleys: "Hunza, Nagar & Swat",
    summary:
      "Apricot and cherry blossoms paint the Karakoram valleys in soft pink and white with crisp, clear skies.",
    packageId: "hunza-attabad-lake",
  },
  {
    id: "summer",
    name: "Summer Alpine",
    months: "June – August",
    temp: "15°C – 26°C",
    icon: Sun,
    valleys: "Deosai, Fairy Meadows & Naran",
    summary:
      "High-altitude passes open up — ideal for Deosai wildflowers, Babusar Top, and turquoise glacial lakes.",
    packageId: "skardu-shangrila-deosai",
  },
  {
    id: "autumn",
    name: "Autumn Golden",
    months: "September – November",
    temp: "8°C – 18°C",
    icon: Leaf,
    valleys: "Hunza, Skardu & Neelum",
    summary:
      "Poplar and apricot orchards ignite in brilliant gold and crimson — a paradise for photographers and couples.",
    packageId: "neelum-valley-arang-kel",
  },
  {
    id: "winter",
    name: "Winter Snow",
    months: "December – February",
    temp: "-4°C – 10°C",
    icon: CloudSnow,
    valleys: "Malam Jabba, Kalam & Murree",
    summary:
      "Fresh alpine snowfall, skiing at Malam Jabba, and cozy fireside chalet stays in peaceful snowbound valleys.",
    packageId: "swat-malam-jabba-kalam",
  },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Zero Hidden Fees",
    desc: "All-inclusive transparent PKR pricing from day one.",
  },
  {
    icon: Hotel,
    title: "Verified Mountain Stays",
    desc: "Personally inspected 4-star lodges & lakefront resorts.",
  },
  {
    icon: Car,
    title: "Modern 4x4 & AC Fleet",
    desc: "Well-maintained Land Cruisers, Prados & Grand Cabins.",
  },
  {
    icon: Headphones,
    title: "24/7 Local Concierge",
    desc: "Live WhatsApp & phone support throughout your trip.",
  },
];

function Packages() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [packages, setPackages] = useState(packagesData);
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get("category") || "All"
  );
  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const [selectedDuration, setSelectedDuration] = useState(
    () => searchParams.get("duration") || "All"
  );
  const [sortBy, setSortBy] = useState("featured");
  const [bgIndex, setBgIndex] = useState(0);
  const [activeSeason, setActiveSeason] = useState(seasons[0]);
  const [tripTier, setTripTier] = useState("Luxury");
  const [tripDays, setTripDays] = useState(5);

  useEffect(() => {
    const urlCat = searchParams.get("category");
    const urlQ = searchParams.get("q");
    const urlDur = searchParams.get("duration");
    if (urlCat) setSelectedCategory(urlCat);
    if (urlQ !== null) setQuery(urlQ);
    if (urlDur) setSelectedDuration(urlDur);

    if (urlCat || urlQ || urlDur) {
      setTimeout(() => {
        const el = document.getElementById("packages-results");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, [searchParams]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/packages`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPackages(data);
      })
      .catch(() => {});
  }, []);

  const perDayRate = tripTier === "Luxury" ? 13500 : tripTier === "Adventure" ? 9500 : 11000;
  const estimatedBudget = perDayRate * tripDays;

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % heroBackdrops.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const filtered = packages
    .filter((pkg) => {
      const matchesCat =
        selectedCategory === "All" ||
        (pkg.category || "").toLowerCase() === selectedCategory.toLowerCase();
      const matchesQuery =
        !query.trim() ||
        pkg.title.toLowerCase().includes(query.toLowerCase()) ||
        pkg.location.toLowerCase().includes(query.toLowerCase()) ||
        (pkg.category || "").toLowerCase().includes(query.toLowerCase());
      const matchesDuration =
        selectedDuration === "All" ||
        selectedDuration === "Any Duration" ||
        (selectedDuration.startsWith("6+")
          ? parseInt(pkg.duration, 10) >= 6
          : (pkg.duration || "").toLowerCase().includes(selectedDuration.slice(0, 6).toLowerCase()));
      return matchesCat && matchesQuery && matchesDuration;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#061A14] flex items-center">
        {heroBackdrops.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt="Lush Green Valleys of Pakistan"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
              idx === bgIndex ? "opacity-100 animate-ken-burns" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Tour Packages
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Explore Curated <span className="text-sky-400">Pakistan Tours</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Handcrafted mountain journeys across Hunza, Skardu, Swat, and Kashmir.
            </p>
          </div>
        </div>
      </section>
      <div id="packages-results" className="scroll-mt-24 bg-white dark:bg-[#050E26] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
          <div className="p-4 sm:p-5 rounded-3xl bg-white/95 dark:bg-[#0A1938]/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/70 shadow-2xl shadow-blue-950/10 space-y-4">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-sky-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search destination or tour (e.g. Hunza, Skardu)..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  <option value="featured">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-sky-500/25"
                      : "bg-[#F8FAFC] dark:bg-[#050E26] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                No packages match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="btn-primary !py-2.5 !px-5"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group rounded-3xl overflow-hidden bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400/70 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-sky-300 text-[11px] font-bold uppercase tracking-wider">
                      {pkg.tag}
                    </span>
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {pkg.rating}
                      <span className="text-slate-500 font-medium">({pkg.reviews})</span>
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-white">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        {pkg.location}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                        <Clock className="w-3.5 h-3.5 text-sky-400" />
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug line-clamp-1">
                        {pkg.title}
                      </h2>

                      <div className="flex items-center gap-1.5 overflow-hidden flex-nowrap">
                        {pkg.highlights.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-50 dark:bg-sky-500/12 border border-sky-200/60 dark:border-sky-400/15 text-sky-700 dark:text-slate-200 text-[11px] font-medium whitespace-nowrap shrink-0"
                          >
                            <CheckCircle2 className="w-3 h-3 text-sky-500 shrink-0" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                          Per Person
                        </span>
                        <span className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50">
                          {pkg.priceLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(pkg, 2)}
                          title="Add to Trip Cart"
                          className="p-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all cursor-pointer"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                        <Link to={`/packages/${pkg.id}`} className="btn-primary !py-2.5 !px-4">
                          Details
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      <section className="py-12 sm:py-14 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="section-kicker text-sky-400">When To Travel</p>
            <h2 className="mt-2 section-heading text-slate-50">
              Four Seasons of <span className="text-sky-400">Northern Pakistan</span>
            </h2>
            <p className="mt-2 section-body text-slate-300">
              Select a season to discover the best valleys, weather, and signature tour for your dates.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
            {seasons.map((season) => {
              const Icon = season.icon;
              const isSelected = activeSeason.id === season.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  onClick={() => setActiveSeason(season)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600 to-sky-500 border-sky-400 text-white shadow-lg shadow-sky-500/25 -translate-y-0.5"
                      : "bg-[#0A1938] border-white/10 text-slate-300 hover:border-sky-400/50"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-display text-sm font-bold">{season.name}</p>
                    <p className={`text-[11px] ${isSelected ? "text-sky-100" : "text-slate-400"}`}>
                      {season.months}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-[#0D1F45] to-[#081530] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/25">
                  Best Valleys: {activeSeason.valleys}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200">
                  Avg Temp: {activeSeason.temp}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeSeason.name} ({activeSeason.months})
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeSeason.summary}
              </p>
            </div>

            <Link
              to={`/packages/${activeSeason.packageId}`}
              className="btn-primary shrink-0 self-start lg:self-center"
            >
              Book Tour
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-14 bg-white dark:bg-[#050E26] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[#F8FAFC] dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 p-7 sm:p-10 shadow-sm">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="section-kicker text-sky-600 dark:text-sky-400">
                  Bespoke Trip Estimator
                </p>
                <h2 className="mt-2 section-heading text-slate-900 dark:text-slate-50">
                  Design Your Own <span className="text-sky-600 dark:text-sky-400">Custom Tour</span>
                </h2>
                <p className="mt-2 section-body text-slate-600 dark:text-slate-300">
                  Pick your travel tier and trip length to get an instant per-person PKR estimate.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    1. Choose Comfort Tier
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {["Adventure", "Family", "Luxury"].map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setTripTier(tier)}
                        className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                          tripTier === tier
                            ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-sky-500/25"
                            : "bg-white dark:bg-[#050E26] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-400"
                        }`}
                      >
                        {tier} Tier
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    <span>2. Trip Duration</span>
                    <span className="text-sky-600 dark:text-sky-400">
                      {tripDays} Days / {tripDays - 1} Nights
                    </span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="10"
                    value={tripDays}
                    onChange={(e) => setTripDays(Number(e.target.value))}
                    className="w-full accent-sky-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-7 rounded-2xl bg-gradient-to-br from-[#0A1938] to-[#050E26] text-white border border-white/10 shadow-xl space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-widest text-sky-300 font-bold">
                  Instant Estimate
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 font-semibold">
                  {tripTier} • {tripDays} Days
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-400">Estimated Per Person</p>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  PKR {estimatedBudget.toLocaleString()}
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  Verified {tripTier.toLowerCase()} mountain stays &amp; daily breakfast
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  Private AC transport / 4x4 jeep &amp; local guide
                </li>
              </ul>

              <Link to="/contact" className="btn-primary w-full">
                Book Custom Tour
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Packages;
