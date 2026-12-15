import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";

function AboutHero() {
  return (
    <section className="relative h-[78vh] min-h-[520px] max-h-[700px] w-full overflow-hidden bg-[#061A14] flex items-center">
      <img
        src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1280&q=75&fm=webp"
        alt="Lush Green Valleys of Northern Pakistan"
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
        <div className="max-w-2xl space-y-5">
          <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
            <Compass className="w-3.5 h-3.5" />
            About PakVista
          </span>

          <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white drop-shadow-md">
            Crafted Journeys <span className="text-sky-400">Across Pakistan</span>
          </h1>

          <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
            Intimate northern mountain expeditions rooted in authentic local hospitality.
          </p>

          <div className="hero-reveal-bottom pt-2">
            <Link to="/packages" className="btn-primary">
              Explore Packages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
