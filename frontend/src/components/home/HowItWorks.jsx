import { Compass, SlidersHorizontal, Backpack } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Choose Your Destination",
    description:
      "Browse curated tours across Hunza, Skardu, Swat, and Kashmir tailored to your travel style and budget.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Customize Your Itinerary",
    description:
      "Pick your dates, hotel tier, and private or group transport with instant transparent PKR pricing.",
  },
  {
    number: "03",
    icon: Backpack,
    title: "Pack & Explore",
    description:
      "Relax while our local guides, verified stays, and 24/7 support team handle every detail of your trip.",
  },
];

function HowItWorks() {
  return (
    <section className="py-10 sm:py-12 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="section-kicker text-sky-400">Simple Process</p>
          <h2 className="mt-2 section-heading text-slate-50">
            How Your <span className="text-sky-400">Journey Begins</span>
          </h2>
          <p className="mt-2.5 section-body text-slate-300">
            From picking your valley to standing beside turquoise alpine lakes in three effortless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative p-7 rounded-3xl bg-gradient-to-b from-[#0D1F45] to-[#081530] border border-white/10 hover:border-sky-400/60 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-sky-950/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white flex items-center justify-center shadow-lg shadow-sky-500/25 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-4xl font-extrabold text-white/10 group-hover:text-sky-400/30 transition-colors select-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
