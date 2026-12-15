import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, MapPin, Star, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { packagesData } from "../../data/packagesData";

function FeaturedPackages() {
  const [packages, setPackages] = useState(packagesData);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/packages`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPackages(data);
      })
      .catch(() => {});
  }, []);
  return (
    <section className="py-9 sm:py-11 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-kicker text-sky-400">Best Packages</p>
            <h2 className="mt-2 section-heading text-slate-50">
              Signature <span className="text-sky-400">Pakistan Tours</span>
            </h2>
          </div>

          <Link
            to="/packages"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100 hover:text-sky-400 transition-colors"
          >
            View all packages
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {packages.slice(0, 6).map((pkg) => (
            <article
              key={pkg.id}
              className="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#0D1F45] to-[#081530] border border-white/10 hover:border-sky-400/60 shadow-xl hover:shadow-2xl hover:shadow-sky-950/50 hover:-translate-y-2 transition-all duration-400 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F45] via-[#0D1F45]/20 to-transparent" />

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-sky-300 text-[11px] font-bold uppercase tracking-wider">
                  {pkg.tag}
                </span>

                <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {pkg.rating}
                  <span className="text-slate-500 font-medium">({pkg.reviews})</span>
                </span>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-slate-200">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    {pkg.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    {pkg.duration}
                  </span>
                </div>
              </div>
              <div className="p-5 pt-3 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-400 transition-colors leading-snug line-clamp-1">
                    {pkg.title}
                  </h3>
                  <div className="flex items-center gap-1.5 overflow-hidden flex-nowrap">
                    {pkg.highlights.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-500/12 border border-sky-400/15 text-slate-200 text-[11px] font-medium whitespace-nowrap shrink-0"
                      >
                        <CheckCircle2 className="w-3 h-3 text-sky-400 shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 block">
                      Per Person
                    </span>
                    <span className="font-display text-xl font-extrabold text-white">
                      {pkg.priceLabel}
                    </span>
                  </div>

                  <Link to={`/packages/${pkg.id}`} className="btn-primary !py-2.5 !px-5">
                    View Details
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedPackages;
