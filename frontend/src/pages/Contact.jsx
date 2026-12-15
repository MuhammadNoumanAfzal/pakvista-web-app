import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useToast } from "../context/ToastContext";

const tripTypes = [
  "Family Holiday",
  "Honeymoon",
  "Adventure Trek",
  "Corporate Retreat",
];

const regionalHubs = [
  {
    city: "Islamabad HQ",
    address: "F-7 Markaz, Jinnah Super, Islamabad",
    role: "Main Concierge Lounge & Departures",
    hours: "Mon – Sun • 9:00 AM – 9:00 PM",
  },
  {
    city: "Hunza Valley Base",
    address: "Karimabad Main Road, Gilgit-Baltistan",
    role: "4x4 Fleet & Upper Hunza Operations",
    hours: "Seasonal • 7:00 AM – 10:00 PM",
  },
  {
    city: "Skardu Operations",
    address: "Shangrila Road, Skardu, Baltistan",
    role: "Deosai Expeditions & Air Transfers",
    hours: "Seasonal • 7:00 AM – 10:00 PM",
  },
];

function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    tripType: "Family Holiday",
    name: "",
    email: "",
    phone: "",
    destination: "Hunza & Attabad Lake",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // Proceed gracefully even if backend is offline
    }
    setSubmitted(true);
    showToast({
      title: "Inquiry Sent!",
      message: `Thank you ${form.name}, our Islamabad travel concierge will contact you shortly.`,
      type: "success",
    });
  };

  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="Contact PakVista"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Contact Us
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Plan Your <span className="text-sky-400">Next Journey</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Connect with our Islamabad curators for bespoke northern itineraries.
            </p>
          </div>
        </div>
      </section>
      <section
        id="contact-form"
        className="relative isolate overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E8F1FF] dark:from-[#081636] dark:via-[#050E26] dark:to-[#081636] transition-colors"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 -z-10 size-80 rounded-full bg-sky-300/25 dark:bg-sky-500/10 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 -z-10 size-80 rounded-full bg-blue-300/25 dark:bg-blue-600/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <aside className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#0A1938] via-[#081530] to-[#050E26] text-white p-8 sm:p-10 border border-white/10 shadow-2xl flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online Now • Avg Reply Under 2 Hours
                </span>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Direct Concierge <span className="text-sky-400">Desk</span>
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Prefer speaking directly with a mountain specialist? Reach our Islamabad team via phone, WhatsApp, or email.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href="tel:+923001234567"
                    className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-sky-400/50 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="grid size-10 place-items-center rounded-xl bg-sky-500/15 text-sky-400">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Phone &amp; WhatsApp
                        </p>
                        <p className="text-sm font-bold text-white">+92 300 1234567</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  <a
                    href="mailto:hello@pakvista.com"
                    className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-sky-400/50 hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="grid size-10 place-items-center rounded-xl bg-sky-500/15 text-sky-400">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Email Concierge
                        </p>
                        <p className="text-sm font-bold text-white">hello@pakvista.com</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>

                  <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="grid size-10 place-items-center rounded-xl bg-sky-500/15 text-sky-400">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                        Islamabad Lounge
                      </p>
                      <p className="text-sm font-bold text-white">F-7 Markaz, Islamabad</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center gap-3 text-xs text-slate-300">
                <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
                <span>Zero obligation quotes • Transparent PKR pricing • 24/7 trip care</span>
              </div>
            </aside>
            <div className="lg:col-span-7 rounded-3xl bg-white/95 dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 shadow-xl">
              <div className="mb-7">
                <p className="section-kicker text-sky-600 dark:text-sky-400">Custom Inquiry</p>
                <h2 className="mt-1.5 section-heading text-slate-900 dark:text-slate-50">
                  Tell Us About <span className="text-sky-600 dark:text-sky-400">Your Trip</span>
                </h2>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Thank you, {form.name}. Our PakVista curator is preparing your{" "}
                    <span className="font-semibold">{form.tripType}</span> itinerary and will reach out to{" "}
                    <span className="font-semibold">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mt-2"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Travel Style
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {tripTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, tripType: type })}
                          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                            form.tripType === type
                              ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-md shadow-sky-500/25"
                              : "bg-[#F8FAFC] dark:bg-[#050E26] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-400"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ayesha Khan"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="ayesha@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                        Preferred Destination
                      </label>
                      <select
                        value={form.destination}
                        onChange={(e) => setForm({ ...form, destination: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      >
                        <option>Hunza &amp; Attabad Lake</option>
                        <option>Skardu &amp; Deosai Plains</option>
                        <option>Fairy Meadows &amp; Nanga Parbat</option>
                        <option>Swat, Malam Jabba &amp; Kalam</option>
                        <option>Neelum Valley &amp; Arang Kel</option>
                        <option>Custom Multi-Valley Itinerary</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                      Trip Details &amp; Special Requests
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred dates, number of guests, hotel tier, or any special requests..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary">
                    Send Inquiry
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-14 bg-[#050E26] dark:bg-[#081636] text-slate-100 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="section-kicker text-sky-400">On-Ground Presence</p>
            <h2 className="mt-2 section-heading text-white">
              Our Regional <span className="text-sky-400">Operations Hubs</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regionalHubs.map((hub) => (
              <div
                key={hub.city}
                className="p-6 rounded-3xl bg-gradient-to-b from-[#0D1F45] to-[#081530] border border-white/10 hover:border-sky-400/50 transition-all duration-300 space-y-2.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
                  <MapPin className="w-3.5 h-3.5" />
                  {hub.city}
                </span>
                <h3 className="font-display text-lg font-bold text-white">{hub.role}</h3>
                <p className="text-sm text-slate-300">{hub.address}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-2 border-t border-white/10">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  {hub.hours}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
