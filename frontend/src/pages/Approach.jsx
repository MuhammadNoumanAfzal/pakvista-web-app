import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import PakVistaProcess from "../components/about/PakVistaProcess";
import MissionVision from "../components/about/MissionVision";
import AboutCta from "../components/about/AboutCta";

function Approach() {
  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="PakVista Travel Approach"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Our Approach
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Thoughtful Planning <span className="text-sky-400">Every Mile</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Seamless mountain routes crafted with local experts and care.
            </p>
            <div className="hero-reveal-bottom pt-2">
              <Link to="/contact" className="btn-primary">
                Plan Your Custom Trip
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PakVistaProcess />
      <MissionVision />
      <AboutCta />
    </div>
  );
}

export default Approach;
