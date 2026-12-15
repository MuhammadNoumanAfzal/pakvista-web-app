import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Globe, Mail, X } from "lucide-react";

const members = [
  {
    name: "Salman Karim",
    role: "Founder & Expedition Director",
    region: "Hunza & Karakoram Specialist",
    image:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=600&q=75&fm=webp",
    bio: "Born in Karimabad, Salman has spent over 12 years designing high-comfort expeditions across the Karakoram and Himalayas. He personally vets every partner lodge, jeep fleet, and mountain route to ensure seamless luxury in the wild.",
    email: "salman@pakvista.com",
  },
  {
    name: "Hira Mansoor",
    role: "Head of Luxury Concierge",
    region: "Bespoke Honeymoon & Family Stays",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=75&fm=webp",
    bio: "Hira crafts personalized honeymoon retreats and multi-generational family itineraries. Her attention to boutique resort selection, private dining, and effortless pacing turns every trip into a cherished memory.",
    email: "hira@pakvista.com",
  },
  {
    name: "Tariq Balti",
    role: "Lead Mountain Guide",
    region: "Skardu, Deosai & Fairy Meadows",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=75&fm=webp",
    bio: "A certified alpine trek leader from Skardu, Tariq brings deep local heritage, wildlife knowledge, and calm mountain leadership to every Deosai crossing and Nanga Parbat base camp hike.",
    email: "tariq@pakvista.com",
  },
  {
    name: "Nadia Qureshi",
    role: "Operations & Safety Lead",
    region: "Fleet, Logistics & 24/7 Support",
    image:
      "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?auto=format&fit=crop&w=600&q=75&fm=webp",
    bio: "Nadia oversees PakVista's nationwide transport fleet, real-time weather monitoring, and 24/7 guest concierge desk — ensuring every departure runs smoothly and safely.",
    email: "nadia@pakvista.com",
  },
];

function TeamSection() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <section
      id="team"
      aria-labelledby="team-grid-heading"
      className="py-14 sm:py-16 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <p className="section-kicker inline-flex rounded-full bg-sky-500/15 border border-sky-400/25 px-4 py-1.5 text-sky-300">
            Our Team
          </p>
          <h2
            id="team-grid-heading"
            className="mt-3 section-heading text-slate-50"
          >
            Behind the <span className="text-sky-400">Journeys</span>
          </h2>
          <p className="mt-2.5 section-body text-slate-300">
            Hover and click any portrait to meet the local curators behind PakVista.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <li key={member.name}>
              <button
                type="button"
                onClick={() => setSelected(member)}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  const radius = 48;
                  event.currentTarget.style.setProperty(
                    "--cursor-x",
                    `${Math.max(radius, Math.min(rect.width - radius, event.clientX - rect.left))}px`
                  );
                  event.currentTarget.style.setProperty(
                    "--cursor-y",
                    `${Math.max(radius, Math.min(rect.height - radius, event.clientY - rect.top))}px`
                  );
                }}
                aria-label={`Read ${member.name}'s bio`}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-3xl bg-slate-200 dark:bg-[#0A1938] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 scale-105 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-[#050E26]/0 transition-colors duration-300 group-hover:bg-[#050E26]/35 group-focus-visible:bg-[#050E26]/35" />
                <span className="pointer-events-none absolute top-[var(--cursor-y,50%)] left-[var(--cursor-x,50%)] grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#050E26] text-xs font-semibold text-white shadow-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:top-auto max-sm:right-3 max-sm:bottom-3 max-sm:left-auto max-sm:size-auto max-sm:translate-x-0 max-sm:translate-y-0 max-sm:px-4 max-sm:py-2 max-sm:opacity-100">
                  Read bio
                </span>
              </button>
              <h3 className="mt-4 text-lg font-bold text-slate-50">
                {member.name}
              </h3>
              <p className="mt-0.5 text-sm text-slate-400">
                {member.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-bio-name"
          className="fixed inset-0 z-[100] flex justify-end"
        >
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-[#050E26]/70 backdrop-blur-xs transition-opacity"
          />

          <aside className="relative z-10 flex h-dvh w-full max-w-lg flex-col overflow-y-auto border-l border-white/10 bg-[#0A1938] px-7 pt-6 pb-12 text-white shadow-2xl sm:px-12 sm:pt-8 sm:pb-14">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close bio"
              className="sticky top-0 z-10 ml-auto grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 bg-[#0A1938]/90 text-white backdrop-blur-sm transition-all duration-200 hover:rotate-90 hover:border-sky-400 hover:bg-sky-500/20"
            >
              <X className="size-5" />
            </button>

            <div className="mt-6">
              <p className="section-kicker text-sky-400">Meet the Curator</p>
              <h2
                id="team-bio-name"
                className="font-display mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                {selected.name}
              </h2>
              <p className="mt-2 text-base text-sky-300 font-medium">{selected.role}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                {selected.region}
              </p>

              <div className="mt-7 h-px bg-white/15" />

              <p className="mt-7 text-base leading-relaxed text-slate-200">
                {selected.bio}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                At PakVista, our team works closely with every guest to craft safe, transparent, and deeply memorable journeys across Pakistan.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${selected.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {selected.email}
                </a>
                <Link
                  to="/packages"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold text-slate-200 hover:border-sky-400 hover:text-sky-300 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  PakVista Tours
                </Link>
              </div>

              <Link
                to="/packages"
                onClick={() => setSelected(null)}
                className="btn-primary mt-8"
              >
                <span>Plan a Trip With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default TeamSection;
