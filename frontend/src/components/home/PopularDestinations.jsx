import { Link } from "react-router-dom";
import { MapPin, Mountain, Calendar, ArrowRight } from "lucide-react";

const destinations = [
  {
    id: "hunza-attabad-lake",
    name: "Hunza Valley",
    region: "Gilgit-Baltistan",
    altitude: "2,438m",
    season: "Apr – Oct",
    tours: "12 Tours",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    id: "skardu-shangrila-deosai",
    name: "Skardu & Deosai",
    region: "Baltistan",
    altitude: "4,114m",
    season: "May – Sep",
    tours: "10 Tours",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    id: "fairy-meadows-nanga-parbat",
    name: "Fairy Meadows",
    region: "Diamer, GB",
    altitude: "3,300m",
    season: "May – Sep",
    tours: "7 Tours",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    id: "swat-malam-jabba-kalam",
    name: "Swat & Kalam",
    region: "Khyber Pakhtunkhwa",
    altitude: "2,000m",
    season: "Year-Round",
    tours: "15 Tours",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
];

function PopularDestinations() {
  return (
    <section className="py-9 sm:py-11 bg-[#F8FAFC] dark:bg-[#050E26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-kicker text-sky-600 dark:text-sky-400">
              Iconic Regions
            </p>
            <h2 className="mt-2 section-heading text-slate-900 dark:text-slate-50">
              Popular <span className="text-sky-600 dark:text-sky-400">Destinations</span>
            </h2>
          </div>

          <Link to="/packages" className="btn-primary !py-2.5 !px-6 self-start sm:self-auto">
            Explore All Regions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.name}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/85 text-slate-900 dark:text-sky-300 text-xs font-bold backdrop-blur-sm">
                  {dest.tours}
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400">
                    <MapPin className="w-3.5 h-3.5" />
                    {dest.region}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {dest.name}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Mountain className="w-3.5 h-3.5 text-sky-500" />
                      {dest.altitude}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-sky-500" />
                      {dest.season}
                    </span>
                  </div>
                  <Link to={`/packages/${dest.id}`} className="btn-primary !py-2 !px-4 !text-xs w-full">
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularDestinations;
