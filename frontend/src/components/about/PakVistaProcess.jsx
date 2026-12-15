import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

const TEAM_MAP = {
  salman: {
    name: "Salman Karim",
    src: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=200&q=80",
  },
  hira: {
    name: "Hira Mansoor",
    src: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=200&q=80",
  },
  tariq: {
    name: "Tariq Balti",
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
  nadia: {
    name: "Nadia Qureshi",
    src: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?auto=format&fit=crop&w=200&q=80",
  },
};

const PROCESS_STEPS = [
  {
    id: "discover",
    title: "Discover",
    duration: "Step 1",
    description:
      "We listen to your dream destinations, travel pace, group size, and comfort preferences to shape your ideal Northern Pakistan journey.",
    offsetClass: "md:ml-0",
    surfaceClass:
      "bg-gradient-to-r from-[#0a1638] to-[#102764] text-white border-white/15 shadow-blue-950/20",
    durationClass: "text-sky-300",
    bodyClass: "text-slate-200",
    iconClass: "border-white/30 bg-white/15 text-white",
    ringClass: "ring-[#0c1d4b]",
    avatars: [TEAM_MAP.salman, TEAM_MAP.hira],
  },
  {
    id: "curate",
    title: "Curate",
    duration: "Step 2",
    description:
      "Our local specialists design a day-by-day route balancing iconic landmarks, hidden valleys, boutique stays, and scenic rest stops.",
    offsetClass: "md:ml-[15%]",
    surfaceClass:
      "bg-gradient-to-r from-[#bae6fd] to-[#dbeafe] text-[#080e22] border-sky-300/70 shadow-sky-900/10",
    durationClass: "text-[#1e3a8a]",
    bodyClass: "text-slate-700",
    iconClass: "border-[#080e22]/20 bg-white/80 text-[#080e22]",
    ringClass: "ring-[#c5e8fd]",
    avatars: [TEAM_MAP.hira, TEAM_MAP.tariq],
  },
  {
    id: "reserve",
    title: "Reserve",
    duration: "Step 3",
    description:
      "We lock in verified valley-view hotels, luxury 4x4 jeeps, chairlift passes, and private transport with transparent PKR pricing.",
    offsetClass: "md:ml-[30%]",
    surfaceClass:
      "bg-gradient-to-r from-[#c7d2fe] to-[#dbeafe] text-[#080e22] border-indigo-300/70 shadow-indigo-900/10",
    durationClass: "text-[#1e3a8a]",
    bodyClass: "text-slate-700",
    iconClass: "border-[#080e22]/20 bg-white/80 text-[#080e22]",
    ringClass: "ring-[#ccd7fe]",
    avatars: [TEAM_MAP.nadia, TEAM_MAP.hira],
  },
  {
    id: "brief",
    title: "Brief",
    duration: "Step 4",
    description:
      "Before departure, you receive a complete digital itinerary, packing checklist, weather forecast, and direct contact with your lead guide.",
    offsetClass: "md:ml-[45%]",
    surfaceClass:
      "bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] text-white border-sky-400/35 shadow-blue-900/20",
    durationClass: "text-sky-100",
    bodyClass: "text-blue-50",
    iconClass: "border-white/30 bg-white/15 text-white",
    ringClass: "ring-[#1f55df]",
    avatars: [TEAM_MAP.salman, TEAM_MAP.tariq, TEAM_MAP.nadia],
  },
  {
    id: "explore",
    title: "Explore",
    duration: "Step 5",
    description:
      "Set off stress-free with punctual pickups, seasoned mountain drivers, and authentic local hospitality at every valley.",
    offsetClass: "md:ml-[60%]",
    surfaceClass:
      "bg-gradient-to-r from-[#bae6fd] to-[#dbeafe] text-[#080e22] border-sky-300/70 shadow-sky-900/10",
    durationClass: "text-[#1e3a8a]",
    bodyClass: "text-slate-700",
    iconClass: "border-[#080e22]/20 bg-white/80 text-[#080e22]",
    ringClass: "ring-[#dbeafe]",
    avatars: [TEAM_MAP.tariq, TEAM_MAP.salman],
  },
  {
    id: "concierge",
    title: "24/7 Care",
    duration: "Step 6",
    description:
      "Our Islamabad concierge desk monitors weather, road conditions, and your comfort around the clock until you arrive home safely.",
    offsetClass: "md:ml-[75%]",
    surfaceClass:
      "bg-gradient-to-r from-[#0a1638] to-[#102764] text-white border-white/15 shadow-blue-950/20",
    durationClass: "text-sky-300",
    bodyClass: "text-slate-200",
    iconClass: "border-white/30 bg-white/15 text-white",
    ringClass: "ring-[#102764]",
    avatars: [TEAM_MAP.nadia, TEAM_MAP.hira, TEAM_MAP.salman],
  },
];

function ProcessBar({ step, isExpanded, onExpand, onCollapse, onToggle }) {
  return (
    <div
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onExpand(step.id);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onCollapse(step.id);
      }}
      className={`relative w-full md:h-[56px] md:w-[25%] ${step.offsetClass} ${
        isExpanded ? "z-30" : "z-10"
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onClick={() => onToggle(step.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle(step.id);
          }
        }}
        className={`rounded-xl border transition-all duration-300 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 md:absolute md:inset-x-0 md:top-0 ${
          step.surfaceClass
        } ${isExpanded ? "shadow-2xl" : "shadow-md"}`}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <h3 className="font-display text-base font-bold tracking-[-0.02em] sm:text-lg">
            {step.title}
          </h3>
          <div className="flex shrink-0 items-center gap-2.5">
            <span className={`text-xs font-semibold ${step.durationClass}`}>
              {step.duration}
            </span>
            <span className={`grid size-6 place-items-center rounded-full border ${step.iconClass}`}>
              <Info aria-hidden="true" className="size-3.5" />
            </span>
          </div>
        </div>

        <div
          className={`grid transition-all duration-400 ease-out ${
            isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pt-1 pb-6 sm:px-6">
              <p className={`text-sm leading-relaxed ${step.bodyClass}`}>
                {step.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center -space-x-2.5">
                {step.avatars.map((person) => (
                  <span
                    key={person.name}
                    title={person.name}
                    className={`relative inline-block size-11 shrink-0 overflow-hidden rounded-full bg-white/15 ring-4 ${step.ringClass}`}
                  >
                    <img
                      src={person.src}
                      alt={person.name}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PakVistaProcess() {
  const [expandedId, setExpandedId] = useState(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, initialDragX: 0 });
  const viewportRef = useRef(null);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e) => {
      const delta = e.clientX - dragStartRef.current.x;
      const next = Math.max(-140, Math.min(140, dragStartRef.current.initialDragX + delta));
      setDragX(next);
    };
    const onUp = () => setIsDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isDragging]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <section
      id="approach"
      aria-labelledby="pakvista-process-heading"
      className="relative isolate overflow-x-clip py-12 sm:py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E8F1FF] dark:from-[#081636] dark:via-[#050E26] dark:to-[#081636] transition-colors"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-10 -z-10 h-28 w-36 opacity-60 bg-[radial-gradient(circle,#60a5fa_1.5px,transparent_2px)] [background-size:16px_16px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 -z-10 size-80 rounded-full bg-sky-300/25 dark:bg-sky-500/10 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 size-80 rounded-full bg-blue-300/25 dark:bg-blue-600/10 blur-3xl"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
          <p className="section-kicker inline-flex rounded-full bg-sky-100 dark:bg-sky-500/15 px-4 py-1.5 text-sky-700 dark:text-sky-400">
            Our Approach
          </p>
          <h2
            id="pakvista-process-heading"
            className="mt-3 section-heading text-slate-900 dark:text-slate-50"
          >
            The <span className="text-sky-600 dark:text-sky-400">PakVista</span> Journey Process
          </h2>
        </header>

        <div
          ref={viewportRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setCursor((c) => ({ ...c, visible: true }));
          }}
          onPointerLeave={() => {
            setCursor((c) => ({ ...c, visible: false }));
            setExpandedId(null);
          }}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && window.innerWidth >= 768) {
              setIsDragging(true);
              dragStartRef.current = { x: e.clientX, initialDragX: dragX };
            }
          }}
          className={`relative mt-10 pt-2 pb-10 md:pb-28 ${
            isDragging ? "cursor-grabbing" : "md:cursor-grab"
          }`}
        >
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%) scale(${
                cursor.visible ? (isDragging ? 0.9 : 1) : 0.6
              })`,
              opacity: cursor.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute top-0 left-0 z-50 hidden size-20 place-items-center rounded-full bg-[#050E26] text-xs font-semibold tracking-wide text-white shadow-xl ring-1 ring-white/20 transition-opacity duration-200 md:grid"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-[10px] text-sky-400">◀</span>
              <span>Drag</span>
              <span className="text-[10px] text-sky-400">▶</span>
            </span>
          </div>

          <div
            style={{
              transform: `translate3d(${dragX}px, 0, 0)`,
              transition: isDragging ? "none" : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="flex w-full flex-col gap-3.5"
          >
            {PROCESS_STEPS.map((step) => (
              <ProcessBar
                key={step.id}
                step={step}
                isExpanded={expandedId === step.id}
                onExpand={(id) => setExpandedId(id)}
                onCollapse={(id) => setExpandedId((prev) => (prev === id ? null : prev))}
                onToggle={(id) => setExpandedId((prev) => (prev === id ? null : id))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PakVistaProcess;
