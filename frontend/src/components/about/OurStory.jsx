import { Quote, CheckCircle2 } from "lucide-react";

const highlights = [
  "Handpicked boutique mountain lodges & lakefront resorts",
  "Certified local guides born & raised in Gilgit-Baltistan",
  "Private luxury 4x4 fleet with 24/7 concierge support",
];

function OurStory() {
  return (
    <section
      id="our-story"
      className="py-14 sm:py-16 bg-white dark:bg-[#050E26] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=75&fm=webp"
                alt="Skardu & Karakoram Horizon"
                className="w-full h-[420px] sm:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Our Heritage
                </p>
                <p className="mt-1 text-sm text-slate-100 font-medium">
                  Born in the valleys of Gilgit-Baltistan, crafted for discerning travelers worldwide.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="section-kicker text-sky-600 dark:text-sky-400">Our Story</p>
              <h2 className="mt-2 section-heading text-slate-900 dark:text-slate-50">
                Where Raw Mountain Majesty Meets{" "}
                <span className="text-sky-600 dark:text-sky-400">Timeless Hospitality</span>
              </h2>
            </div>

            <p className="section-body text-slate-600 dark:text-slate-300">
              PakVista began with a simple belief: exploring Pakistan&apos;s breathtaking northern frontiers shouldn&apos;t mean compromising on comfort, safety, or transparency. What started as a boutique team of local mountaineers and hospitality specialists has grown into Pakistan&apos;s premier curated travel house.
            </p>

            <ul className="space-y-3 pt-1">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0A1938] border-l-4 border-sky-500 space-y-2">
              <Quote className="w-5 h-5 text-sky-500/60" />
              <p className="text-sm italic text-slate-700 dark:text-slate-200 leading-relaxed">
                &ldquo;We don&apos;t just plan itineraries — we open doors to hidden valleys, warm fireside conversations, and moments that stay with you for a lifetime.&rdquo;
              </p>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 pt-1">
                — Salman Karim, Founder &amp; Expedition Director
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurStory;
