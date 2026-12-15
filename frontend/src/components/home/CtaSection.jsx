import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CtaSection() {
  return (
    <section className="py-9 sm:py-11 bg-white dark:bg-[#050E26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden px-8 py-11 sm:px-16 text-center shadow-2xl group bg-[#050E26]">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=75&fm=webp"
            alt="Northern Pakistan Mountains"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-[#050E26]/60" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              Start Your Journey
            </span>
            <h2 className="section-heading text-white">
              Ready to Explore <span className="text-sky-400">Northern Pakistan?</span>
            </h2>
            <p className="section-body text-white/90">
              Book a ready-made package or customize your own itinerary with our travel experts today.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link to="/packages" className="btn-primary">
                Explore All Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/dashboard" className="btn-secondary">
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
