import { ShieldCheck, Compass, Headphones, Wallet } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Local Northern Experts",
    description: "Itineraries crafted by experienced guides who know every valley, pass, and hidden lake.",
  },
  {
    icon: Wallet,
    title: "Transparent PKR Pricing",
    description: "Clear, all-inclusive package rates with zero hidden charges or surprise add-ons.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Stays & Transport",
    description: "Clean partner hotels, well-maintained 4x4 jeeps, and comfortable AC coaches.",
  },
  {
    icon: Headphones,
    title: "24/7 Trip Assistance",
    description: "Dedicated WhatsApp and phone support from departure until you return home safely.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-9 sm:py-11 bg-[#F3F7FF] dark:bg-[#050E26] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p className="section-kicker text-blue-600 dark:text-sky-400">
            Why Choose PakVista
          </p>
          <h2 className="mt-2 section-heading text-[#050E26] dark:text-white">
            Crafted for Comfort, Built for <span className="text-blue-600 dark:text-sky-400">Adventure</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group p-7 rounded-2xl bg-white dark:bg-[#0A1938] border border-blue-100 dark:border-blue-900/60 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 shadow-md shadow-blue-600/25 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
