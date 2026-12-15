import { useEffect, useRef, useState } from "react";
import { Award, Compass, Headphones, Map, Star, Users } from "lucide-react";
import pakvistaLogo from "../../assets/pakvista-logo.jpg";

const stats = [
  {
    value: "15K+",
    label: "Happy Explorers",
    Icon: Users,
    description:
      "Families, couples, and solo adventurers who have traveled across Northern Pakistan with PakVista.",
  },
  {
    value: "40+",
    label: "Curated Routes",
    Icon: Map,
    description:
      "Handcrafted itineraries spanning Hunza, Skardu, Deosai, Fairy Meadows, Swat, and Azad Kashmir.",
  },
  {
    value: "12+",
    label: "Years of Excellence",
    Icon: Award,
    description:
      "Over a decade of mountain hospitality, safety-first logistics, and unforgettable expeditions.",
  },
  {
    value: "4.9",
    label: "Traveler Rating",
    Icon: Star,
    description:
      "Verified guest reviews celebrating our punctual transport, clean stays, and transparent pricing.",
  },
  {
    value: "100%",
    label: "Local Guides",
    Icon: Compass,
    description:
      "Every tour is led by certified local guides who know every pass, lake, and hidden viewpoint.",
  },
  {
    value: "24/7",
    label: "Trip Concierge",
    Icon: Headphones,
    description:
      "Dedicated WhatsApp and phone assistance from the moment you depart until you return home.",
  },
];

function ScrollStats() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setProgress(p);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    const onResize = () => {
      setViewportWidth(window.innerWidth);
      update();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const cardWidth =
    viewportWidth < 640
      ? Math.min(viewportWidth * 0.68, 240)
      : Math.min(viewportWidth * 0.72, 310);
  const step = cardWidth + 44;
  const curvature = 0.34 / Math.max(viewportWidth, 640);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="scroll-stats-title"
      className="relative h-[320svh] bg-[#F8FAFC] dark:bg-[#081636] transition-colors"
    >
      <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden flex flex-col items-center justify-between py-10 px-5 sm:px-8">
        <header className="text-center z-10">
          <p className="section-kicker text-sky-600 dark:text-sky-400">
            By The Numbers
          </p>
          <h2
            id="scroll-stats-title"
            className="mt-2 section-heading text-slate-900 dark:text-slate-50"
          >
            Trusted by Explorers{" "}
            <span className="text-sky-600 dark:text-sky-400">Worldwide</span>
          </h2>
          <p className="mt-2 section-body text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Scroll to glide through the milestones behind every PakVista expedition.
          </p>
        </header>
        <ul className="grid min-h-0 w-full flex-1 place-items-center relative">
          {stats.map((stat, index) => {
            const Icon = stat.Icon;
            const x = index * step - progress * (stats.length - 1) * step;
            const y = curvature * x * x;
            const rotate = (Math.atan(2 * curvature * x) * 180) / Math.PI;

            return (
              <li
                key={stat.label}
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`,
                  width: `${cardWidth}px`,
                }}
                className="col-start-1 row-start-1 will-change-transform"
              >
                <div
                  className={`group flex aspect-[7/8] flex-col justify-between gap-4 rounded-3xl border p-6 shadow-xl transition-shadow duration-300 hover:shadow-2xl sm:p-7 ${
                    index % 2
                      ? "border-sky-400/40 bg-gradient-to-br from-blue-600 to-[#0A1938] text-white"
                      : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A1938] text-slate-900 dark:text-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-none font-bold tracking-tight tabular-nums">
                      {stat.value}
                    </span>
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                        index % 2
                          ? "bg-white/15 text-sky-300"
                          : "bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400"
                      }`}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                  </div>

                  <div className="mt-4 border-t border-current/15 pt-4">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                      {stat.label}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed opacity-80">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="relative z-10 flex items-center gap-2.5 opacity-80">
          <img
            src={pakvistaLogo}
            alt="PakVista"
            className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-300 dark:ring-white/20"
          />
          <span className="font-display font-bold text-base text-slate-900 dark:text-white">
            Pak<span className="text-sky-500">Vista</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export default ScrollStats;
