import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
} from "lucide-react";
import AboutCta from "../components/about/AboutCta";

const services = [
  {
    number: "01",
    title: "Private 4x4 Expeditions",
    tag: "Most Popular",
    description:
      "Late-model Land Cruisers, Prados, and luxury Grand Cabins driven by seasoned Karakoram & Himalayan mountain specialists.",
    perks: ["Verified 4x4 Fleet", "Mountain-Trained Drivers", "Fuel & Tolls Included"],
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    number: "02",
    title: "Boutique Chalets & Resorts",
    tag: "Handpicked",
    description:
      "Personally inspected 4 & 5-star lakefront cottages, heritage forts, and alpine lodges across Hunza, Skardu, Swat, and Neelum.",
    perks: ["Valley-View Suites", "Daily Gourmet Breakfast", "Priority Check-In"],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    number: "03",
    title: "Bespoke Honeymoon Escapes",
    tag: "Luxury",
    description:
      "Private candlelit dinners, floral suite setups, lakeside photography sessions, and flexible couple-paced itineraries.",
    perks: ["Private Riverfront Dining", "Complimentary Decor", "Flexible Pacing"],
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    number: "04",
    title: "Corporate & Group Retreats",
    tag: "All-Inclusive",
    description:
      "End-to-end logistics for executive offsites, leadership retreats, and family reunions with dedicated tour managers.",
    perks: ["Dedicated Trip Manager", "Group Gala Dinners", "Seamless Transport"],
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    number: "05",
    title: "Domestic Air & Heli Transfers",
    tag: "VIP Access",
    description:
      "Seamless Islamabad–Skardu and Gilgit flight coordination plus private charter arrangements for time-sensitive travelers.",
    perks: ["Airport Meet & Greet", "Flight Rebooking Support", "Private Transfers"],
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    number: "06",
    title: "24/7 Expedition Concierge",
    tag: "Peace of Mind",
    description:
      "Live weather tracking, medical-kit readiness, and round-the-clock WhatsApp concierge support from departure to return.",
    perks: ["Live Weather Monitoring", "Direct WhatsApp Desk", "Emergency Backup"],
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
];

const portfolioItems = [
  {
    id: "hunza-attabad-lake",
    region: "Hunza",
    title: "Autumn Golden Foliage Expedition",
    guests: "18 Guests • 6 Days",
    highlight: "Private Attabad Yacht & Eagle's Nest Sunset",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=75&fm=webp",
  },
  {
    id: "skardu-shangrila-deosai",
    region: "Skardu",
    title: "Deosai & Cold Desert 4x4 Safari",
    guests: "12 Guests • 7 Days",
    highlight: "Sheosar Lake Camp & Shigar Fort Heritage Stay",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=75&fm=webp",
  },
  {
    id: "fairy-meadows-nanga-parbat",
    region: "Hunza",
    title: "Nanga Parbat Base Alpine Retreat",
    guests: "8 Guests • 5 Days",
    highlight: "Luxury Pinewood Cabins & Stargazing Bonfire",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=75&fm=webp",
  },
  {
    id: "swat-malam-jabba-kalam",
    region: "Swat",
    title: "Kalam & Mahodand Corporate Offsite",
    guests: "32 Guests • 4 Days",
    highlight: "Malam Jabba Resort & Riverside Trout Gala",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=700&q=75&fm=webp",
  },
  {
    id: "neelum-valley-arang-kel",
    region: "Kashmir",
    title: "Arang Kel Private Honeymoon",
    guests: "2 Guests • 5 Days",
    highlight: "Riverfront Chalet & Private Chairlift Tour",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=75&fm=webp",
  },
];

const regions = ["All", "Hunza", "Skardu", "Swat", "Kashmir"];

function Services() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeRegion, setActiveRegion] = useState("All");

  const activeService = services[activeServiceIdx];
  const filteredPortfolio =
    activeRegion === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.region === activeRegion);

  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="PakVista Luxury Travel Services"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Our Services
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Bespoke Luxury <span className="text-sky-400">Travel Services</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Private 4x4 expeditions, boutique valley stays, and curated hospitality.
            </p>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-white dark:bg-[#050E26] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-kicker text-sky-600 dark:text-sky-400">What We Offer</p>
              <h2 className="mt-2 section-heading text-slate-900 dark:text-slate-50">
                Tailored <span className="text-sky-600 dark:text-sky-400">Travel Services</span>
              </h2>
            </div>
            <p className="section-body text-slate-600 dark:text-slate-300 max-w-md">
              Hover or select any service to preview our curated standards and inclusions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.number}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`group w-full text-left py-5 px-4 sm:px-5 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#F8FAFC] dark:bg-[#0A1938] rounded-2xl border-transparent"
                        : "hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 sm:gap-5">
                        <span
                          className={`font-display text-sm font-bold tracking-wider transition-colors ${
                            isActive
                              ? "text-sky-600 dark:text-sky-400"
                              : "text-slate-400 dark:text-slate-500"
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3
                          className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                            isActive
                              ? "text-slate-900 dark:text-white"
                              : "text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`hidden sm:inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors ${
                            isActive
                              ? "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {service.tag}
                        </span>
                        <span
                          className={`grid size-9 place-items-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? "bg-sky-600 border-sky-600 text-white rotate-45"
                              : "border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <div
                      className={`grid transition-all duration-400 ease-out ${
                        isActive ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-9 sm:pl-10">
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative h-[440px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 bg-[#050E26]">
                {services.map((s, idx) => (
                  <img
                    key={s.number}
                    src={s.image}
                    alt={s.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                      idx === activeServiceIdx
                        ? "opacity-100 scale-105"
                        : "opacity-0 scale-100 pointer-events-none"
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050E26]/95 via-[#050E26]/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider">
                    {activeService.number} • {activeService.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeService.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {activeService.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-primary !py-2.5 !px-5 mt-2">
                    Book This Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="section-kicker text-sky-400">Expedition Portfolio</p>
              <h2 className="mt-2 section-heading text-slate-50">
                Signature <span className="text-sky-400">Past Journeys</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setActiveRegion(reg)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    activeRegion === reg
                      ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-sky-500/25"
                      : "bg-[#0A1938] text-slate-300 border border-slate-800 hover:border-sky-400"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredPortfolio.map((item, idx) => {
              const isWide = activeRegion === "All" && idx === 0;
              return (
                <Link
                  key={item.title}
                  to={`/packages/${item.id}`}
                  className={`group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 ${
                    isWide
                      ? "md:col-span-8 h-[360px] sm:h-[400px]"
                      : activeRegion === "All" && idx === 1
                      ? "md:col-span-4 h-[360px] sm:h-[400px]"
                      : "md:col-span-4 h-[330px]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050E26]/95 via-[#050E26]/30 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-sky-300 text-xs font-semibold">
                      {item.region}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-sky-500 group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                      {item.guests}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 pt-1">
                      <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      {item.highlight}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <AboutCta />
    </div>
  );
}

export default Services;
