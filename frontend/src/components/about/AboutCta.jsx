import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function AboutCta() {
  return (
    <section className="py-14 sm:py-16 bg-white dark:bg-[#050E26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden px-8 py-14 sm:px-16 text-center shadow-2xl bg-[#050E26]">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=75&fm=webp"
            alt="Fairy Meadows Luxury Retreat"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050E26]/85 via-[#050E26]/65 to-[#050E26]/85" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 section-kicker">
              Bespoke Travel Concierge
            </span>

            <h2 className="section-heading text-white">
              Ready to Design Your <span className="text-sky-400">Private Escape?</span>
            </h2>

            <p className="section-body text-slate-200 max-w-xl mx-auto">
              Browse our signature packages or let our travel advisors craft a custom itinerary built around your pace and preferences.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link to="/packages" className="btn-primary">
                Browse Signature Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/" className="btn-secondary">
                Back to Home
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutCta;
