import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Headphones,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const faqs = [
  {
    category: "Bookings",
    q: "How do I confirm my tour booking?",
    a: "Choose any package or submit a custom inquiry on our Contact page. A 30% advance confirms your verified hotels and 4x4 transport, with the remaining balance payable before departure.",
  },
  {
    category: "Bookings",
    q: "What is your cancellation and rescheduling policy?",
    a: "Free rescheduling is available up to 7 days before departure. Cancellations made 10+ days prior receive a 90% refund; within 5–9 days receive a 50% refund or full travel credit.",
  },
  {
    category: "Safety",
    q: "Are your tours safe for families and solo female travelers?",
    a: "Absolutely. All stays are personally vetted, drivers are background-checked mountain specialists, and our 24/7 Islamabad concierge tracks every trip live.",
  },
  {
    category: "Custom Tours",
    q: "Can I customize hotel tiers or request a private vehicle?",
    a: "Yes — every PakVista package can be upgraded to 5-star luxury resorts, private Land Cruisers/Prados, or domestic flights to Skardu and Gilgit.",
  },
  {
    category: "Safety",
    q: "What happens if weather affects Babusar Pass or flights?",
    a: "Our operations desk continuously monitors weather and road alerts. If a pass closes or a flight is delayed, we seamlessly reroute via Karakoram Highway or adjust stays at no extra agency fee.",
  },
];

const categories = ["All", "Bookings", "Safety", "Custom Tours"];

function Support() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="PakVista 24/7 Traveler Support"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Traveler Support
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Always Here <span className="text-sky-400">For You</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Dedicated 24/7 concierge care, instant answers, and live trip assistance.
            </p>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E8F1FF] dark:from-[#081636] dark:via-[#050E26] dark:to-[#081636] transition-colors">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-sky-300/25 dark:bg-sky-500/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="tel:+923001234567"
              className="group p-6 rounded-3xl bg-white/95 dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                24/7 Emergency Line
              </p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                +92 300 1234567
              </p>
            </a>

            <a
              href="mailto:hello@pakvista.com"
              className="group p-6 rounded-3xl bg-white/95 dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Email Concierge
              </p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                hello@pakvista.com
              </p>
            </a>

            <Link
              to="/contact"
              className="group p-6 rounded-3xl bg-white/95 dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Custom Itinerary Desk
              </p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Request Tailored Quote →
              </p>
            </Link>
          </div>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="section-kicker text-sky-600 dark:text-sky-400">Quick Answers</p>
                <h2 className="mt-1 section-heading text-slate-900 dark:text-slate-50">
                  Frequently Asked <span className="text-sky-600 dark:text-sky-400">Questions</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setOpenIndex(0);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md"
                        : "bg-white dark:bg-[#0A1938] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl bg-white dark:bg-[#0A1938] border transition-all duration-300 ${
                      isOpen
                        ? "border-sky-400/70 shadow-lg shadow-sky-900/5"
                        : "border-slate-200/80 dark:border-slate-800"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[11px] font-bold">
                          {faq.category}
                        </span>
                        <span className="font-display font-bold text-slate-900 dark:text-slate-50">
                          {faq.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-sky-500 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 pt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-14 bg-[#050E26] dark:bg-[#081636] text-slate-100 border-b border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/25 text-sky-400 flex items-center justify-center mx-auto">
            <Headphones className="w-6 h-6" />
          </div>
          <h2 className="section-heading text-white">
            Still Need <span className="text-sky-400">Personal Assistance?</span>
          </h2>
          <p className="section-body text-slate-300 max-w-xl mx-auto">
            Our Islamabad travel advisors are standing by to help with custom itineraries, flight changes, or urgent trip support.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-primary">
              Contact Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Support;
