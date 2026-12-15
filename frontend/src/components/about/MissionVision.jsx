import { useState } from "react";
import { Compass, HeartHandshake, ShieldCheck, Mountain } from "lucide-react";

const CORE_VALUES = [
  {
    id: "explore",
    number: "VALUE 1",
    title: "Explore\nbeyond limits",
    backHeadline: "Go where the map fades.",
    description:
      "We take you beyond crowded tourist stops into hidden alpine valleys, ancient forts, and untouched Karakoram viewpoints.",
    staggerClass: "lg:mt-14",
    surfaceClass:
      "bg-gradient-to-br from-[#0a1638] via-[#102764] to-[#16368a] text-white border-white/15 shadow-blue-950/25",
    mutedClass: "text-sky-300/90",
    bodyClass: "text-slate-200",
    iconBgClass: "bg-white/10 ring-1 ring-white/15",
    iconColor: "#38bdf8",
    Icon: Compass,
  },
  {
    id: "comfort",
    number: "VALUE 2",
    title: "Comfort\nin every mile",
    backHeadline: "Luxury in the wild.",
    description:
      "From handpicked lakefront chalets to well-maintained 4x4 vehicles, we pair rugged mountain beauty with effortless comfort.",
    staggerClass: "lg:mt-0",
    surfaceClass:
      "bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-[#e0f2fe] text-[#0b1f4d] border-blue-200/90 shadow-blue-900/10",
    mutedClass: "text-sky-700",
    bodyClass: "text-slate-700",
    iconBgClass: "bg-blue-600/10 ring-1 ring-blue-600/15",
    iconColor: "#0284c7",
    Icon: Mountain,
  },
  {
    id: "local",
    number: "VALUE 3",
    title: "Local\nat heart",
    backHeadline: "Authentic hospitality.",
    description:
      "Our guides are born and raised in Gilgit-Baltistan, Swat, and Kashmir — sharing real stories, culture, and warm hospitality.",
    staggerClass: "lg:mt-20",
    surfaceClass:
      "bg-gradient-to-br from-[#1d4ed8] via-[#2563eb] to-[#0284c7] text-white border-sky-300/35 shadow-blue-900/25",
    mutedClass: "text-sky-100",
    bodyClass: "text-blue-50",
    iconBgClass: "bg-white/15 ring-1 ring-white/20",
    iconColor: "#e0f2fe",
    Icon: HeartHandshake,
  },
  {
    id: "safety",
    number: "VALUE 4",
    title: "Safety\nalways first",
    backHeadline: "Travel with total peace.",
    description:
      "Verified stays, experienced mountain drivers, transparent PKR pricing, and 24/7 concierge support from departure to return.",
    staggerClass: "lg:mt-6",
    surfaceClass:
      "bg-gradient-to-br from-[#bae6fd] via-[#e0f2fe] to-[#cfe8ff] text-[#0b1f4d] border-sky-200/90 shadow-sky-900/10",
    mutedClass: "text-blue-700",
    bodyClass: "text-slate-700",
    iconBgClass: "bg-sky-700/10 ring-1 ring-sky-700/15",
    iconColor: "#0369a1",
    Icon: ShieldCheck,
  },
];

function CoreValueCard({ item, index, isActive, onActivate, onDeactivate, onToggle }) {
  const Icon = item.Icon;

  return (
    <div
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onActivate(item.id);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onDeactivate(item.id);
      }}
      className={`relative w-full min-w-0 transition-[transform,z-index] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-[270px] xl:w-[290px] lg:shrink-0 ${
        index > 0 ? "lg:-ml-5 xl:-ml-6" : ""
      } ${item.staggerClass} ${isActive ? "z-30 lg:-translate-y-3 lg:scale-[1.04]" : "z-10"}`}
      style={{ perspective: "1200px" }}
    >
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-pressed={isActive}
        aria-label={`${item.number}: ${item.title.replace(/\n/g, " ")}. ${
          isActive ? "Showing details" : "Flip to read more"
        }`}
        className="group block h-[350px] w-full cursor-pointer rounded-3xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 sm:h-[375px]"
      >
        <div
          className="relative size-full rounded-3xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: "preserve-3d",
            transform: isActive ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <div
            className={`absolute inset-0 flex flex-col justify-between rounded-3xl border p-7 shadow-xl sm:p-8 ${item.surfaceClass}`}
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <div
              className={`grid size-16 place-items-center rounded-2xl ${item.iconBgClass}`}
              style={{ color: item.iconColor }}
            >
              <Icon aria-hidden="true" className="size-8 stroke-[1.75]" />
            </div>

            <div>
              <p className={`text-[11px] font-bold tracking-[0.16em] uppercase ${item.mutedClass}`}>
                {item.number}
              </p>
              <h3 className="font-display mt-2.5 text-2xl leading-[1.08] font-bold tracking-[-0.02em] whitespace-pre-line sm:text-[1.65rem]">
                {item.title}
              </h3>
            </div>
          </div>
          <div
            className={`absolute inset-0 flex flex-col justify-between rounded-3xl border p-6 shadow-2xl sm:p-7 ${item.surfaceClass}`}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div>
              <p className={`text-[11px] font-bold tracking-[0.16em] uppercase ${item.mutedClass}`}>
                {item.number}
              </p>
              <h3 className="font-display mt-2 text-xl leading-tight font-bold tracking-[-0.02em] sm:text-2xl">
                {item.backHeadline}
              </h3>
              <p className={`mt-4 text-sm leading-relaxed sm:text-[15px] ${item.bodyClass}`}>
                {item.description}
              </p>
            </div>

            <span className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${item.mutedClass}`}>
              PakVista Core Value
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

function MissionVision() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section
      id="core-values"
      aria-labelledby="core-values-heading"
      className="relative isolate overflow-x-clip py-14 sm:py-16 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="w-full text-center sm:text-left">
          <p className="section-kicker inline-flex rounded-full bg-sky-500/15 border border-sky-400/25 px-4 py-1.5 text-sky-300">
            What we believe in
          </p>
          <h2
            id="core-values-heading"
            className="mt-4 font-display text-2xl sm:text-4xl lg:text-[2.65rem] leading-[1.16] font-bold tracking-[-0.03em] text-slate-50 max-w-4xl"
          >
            We craft journeys with{" "}
            <span className="text-sky-400">comfort and integrity</span>,
            guided by local experts who treat every traveler like family.
          </h2>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:flex lg:items-start lg:justify-center lg:gap-0 lg:pb-6">
          {CORE_VALUES.map((item, index) => (
            <CoreValueCard
              key={item.id}
              item={item}
              index={index}
              isActive={activeId === item.id}
              onActivate={(id) => setActiveId(id)}
              onDeactivate={(id) => setActiveId((prev) => (prev === id ? null : prev))}
              onToggle={(id) => setActiveId((prev) => (prev === id ? null : id))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
