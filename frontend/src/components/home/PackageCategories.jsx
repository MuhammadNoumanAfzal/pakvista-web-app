import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const travelStyles = [
  {
    name: "Mountain Treks",
    trips: "14 Packages",
    tagline: "Karakoram & Himalayan trails",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "Family Holidays",
    trips: "18 Packages",
    tagline: "Comfortable resorts & scenic drives",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "Honeymoon Escapes",
    trips: "9 Packages",
    tagline: "Private lakesides & cozy chalets",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "Adventure & Camping",
    trips: "12 Packages",
    tagline: "Stargazing & bonfire nights",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "4x4 Road Trips",
    trips: "11 Packages",
    tagline: "Deosai, Babusar & Khunjerab Pass",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "Cultural & Heritage",
    trips: "8 Packages",
    tagline: "Ancient forts, valleys & local craft",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
  {
    name: "Luxury Retreats",
    trips: "7 Packages",
    tagline: "5-star mountain lodges & private transfers",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=640&q=75&fm=webp",
  },
];

function PackageCategories() {
  const sliderRef = useRef(null);
  const [categories, setCategories] = useState(travelStyles);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setCategories(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      const container = sliderRef.current;
      if (!container) return;
      const cardWidth = container.firstElementChild?.offsetWidth || 310;
      const step = cardWidth + 24;
      const atEnd =
        container.scrollLeft + container.clientWidth >= container.scrollWidth - 20;
      if (atEnd) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 2400);
    return () => clearInterval(timer);
  }, [paused]);

  const scrollSlider = (direction) => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.offsetWidth || 320;
    const gap = 24;
    const step = cardWidth + gap;
    container.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.offsetWidth || 320;
    const index = Math.round(container.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.min(Math.max(index, 0), travelStyles.length - 1));
  };

  const scrollToIndex = (index) => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild?.offsetWidth || 320;
    container.scrollTo({
      left: index * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-9 sm:py-11 bg-white dark:bg-[#050E26] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-kicker text-blue-600 dark:text-sky-400">
              Tour Categories
            </p>
            <h2 className="mt-2 section-heading text-[#050E26] dark:text-white">
              Browse by <span className="text-blue-600 dark:text-sky-400">Travel Style</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollSlider("prev")}
              aria-label="Previous travel styles"
              className="w-11 h-11 rounded-full border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#0A1938] text-[#050E26] dark:text-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:-translate-y-0.5 transition-all duration-300 shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("next")}
              aria-label="Next travel styles"
              className="w-11 h-11 rounded-full border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#0A1938] text-[#050E26] dark:text-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:-translate-y-0.5 transition-all duration-300 shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pt-3 pb-4"
        >
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/packages?category=${encodeURIComponent(cat.name)}`}
              className="group relative snap-start shrink-0 w-[280px] sm:w-[300px] lg:w-[310px] h-96 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-blue-900/20 hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050E26]/85 via-[#050E26]/20 to-transparent" />

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="section-kicker text-sky-400">
                  {cat.trips}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{cat.name}</h3>
                <p className="text-sm text-white/80 mt-1">{cat.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-center gap-2">
          {travelStyles.map((cat, idx) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to ${cat.name}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-8 bg-blue-600 dark:bg-sky-400"
                  : "w-2 bg-blue-200 dark:bg-blue-800 hover:bg-blue-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PackageCategories;
