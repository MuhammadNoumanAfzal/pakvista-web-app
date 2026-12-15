import { Link } from "react-router-dom";
import { ArrowRight, Compass, Lock, ShieldCheck } from "lucide-react";

const sections = [
  {
    id: "collect",
    number: "01",
    title: "Information We Collect",
    body: "When you inquire about or book a tour with PakVista Travel & Tourism, we collect only the details needed to organize your trip safely — including your name, contact number, email address, CNIC/passport details for hotel check-ins and permits, and travel preferences.",
  },
  {
    id: "use",
    number: "02",
    title: "How We Use Your Information",
    body: "Your information is used strictly to confirm hotel reservations, arrange 4x4 transport and domestic flights, share real-time itinerary updates, and provide 24/7 concierge support during your expedition. We never sell or rent traveler data to third parties.",
  },
  {
    id: "security",
    number: "03",
    title: "Data Security & Storage",
    body: "All booking records and guest identification details are stored securely with restricted access limited to our authorized operations team and verified hospitality partners required for your itinerary.",
  },
  {
    id: "cookies",
    number: "04",
    title: "Cookies & Website Preferences",
    body: "We use lightweight local storage and essential cookies solely to remember your theme preference (light/dark mode) and enhance your browsing experience across PakVista.",
  },
  {
    id: "rights",
    number: "05",
    title: "Your Rights & Contact",
    body: "You may request access to, correction of, or deletion of your personal booking data at any time by emailing hello@pakvista.com or calling +92 300 1234567.",
  },
];

function PrivacyPolicy() {
  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="PakVista Privacy & Trust"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Legal &amp; Trust
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Your Privacy <span className="text-sky-400">Our Promise</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Transparent data protection and guest confidentiality on every journey.
            </p>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E8F1FF] dark:from-[#081636] dark:via-[#050E26] dark:to-[#081636] transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div className="p-6 rounded-3xl bg-white/95 dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 text-sky-600 dark:text-sky-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="section-kicker">Contents</span>
                </div>

                <ul className="space-y-2">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="flex items-center gap-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                      >
                        <span className="font-mono text-xs font-bold text-sky-500">
                          {sec.number}
                        </span>
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-sky-500" />
                  Last updated: December 2026
                </div>
              </div>
            </aside>
            <div className="lg:col-span-8 space-y-5">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 p-7 sm:p-8 rounded-3xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400/50 shadow-sm transition-all duration-300 space-y-3"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-bold">
                    Clause {sec.number}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {sec.title}
                  </h2>
                  <p className="section-body text-slate-600 dark:text-slate-300">{sec.body}</p>
                </article>
              ))}

              <div className="pt-3">
                <Link to="/contact" className="btn-primary">
                  Questions? Contact Our Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPolicy;
