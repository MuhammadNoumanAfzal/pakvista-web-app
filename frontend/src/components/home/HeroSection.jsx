import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    region: "Diamer • Gilgit-Baltistan",
    titleTop: "Experience",
    titleHighlight: "Fairy Meadows.",
    subtitle:
      "Wake up to pine-scented alpine pastures facing one of the tallest mountain walls on Earth.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1280&q=75&fm=webp",
  },
  {
    id: 2,
    region: "Baltistan • Pakistan",
    titleTop: "Discover",
    titleHighlight: "Skardu & Deosai.",
    subtitle:
      "Journey across the Land of Giants, serene Shangrila lakes, and dramatic cold desert dunes.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1280&q=75&fm=webp",
  },
  {
    id: 3,
    region: "Khyber Pakhtunkhwa • Pakistan",
    titleTop: "Escape to",
    titleHighlight: "Swat & Kalam.",
    subtitle:
      "Crystal-clear Mahodand Lake, lush cedar forests, and cool mountain rivers crafted for peaceful getaways.",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1280&q=75&fm=webp",
  },
  {
    id: 4,
    region: "Gilgit-Baltistan • Pakistan",
    titleTop: "Explore",
    titleHighlight: "Hunza Valley.",
    subtitle:
      "Experience turquoise Attabad Lake, ancient Baltit Fort, and golden mountain peaks in the heart of the Karakoram.",
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1280&q=75&fm=webp",
  },
];

function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const active = slides[current];

  return (
    <section className="relative h-screen min-h-[640px] max-h-[880px] w-full overflow-hidden bg-[#050E26]">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.titleHighlight}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
        </div>
      ))}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-20">
        <div key={active.id} className="max-w-4xl space-y-6">
          <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
            <MapPin className="w-3.5 h-3.5" />
            {active.region}
          </span>

          <h1 className="hero-reveal-left text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white md:whitespace-nowrap drop-shadow-md">
            {active.titleTop}{" "}
            <span className="text-sky-400">{active.titleHighlight}</span>
          </h1>

          <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
            {active.subtitle}
          </p>

          <div className="hero-reveal-bottom flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 max-w-xs sm:max-w-none">
            <Link to="/packages" className="btn-primary">
              Explore Packages
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link to="/about" className="btn-secondary">
              Plan Custom Trip
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
