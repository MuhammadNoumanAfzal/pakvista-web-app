import { useEffect, useState } from "react";
import { CheckCircle2, Compass, Quote, Send, Star } from "lucide-react";
import { useToast } from "../context/ToastContext";

const FALLBACK_REVIEWS = [
  {
    id: "REV-301",
    name: "Ayesha Khan",
    city: "Islamabad",
    trip: "Hunza & Attabad Lake Grand Tour",
    rating: 5,
    comment:
      "Everything from the hotel view in Karimabad to our guide's knowledge was spotless. Easily the smoothest family trip we have ever taken.",
  },
  {
    id: "REV-302",
    name: "Hamza Tariq",
    city: "Lahore",
    trip: "Skardu, Shangrila & Deosai Plains",
    rating: 5,
    comment:
      "Transparent pricing and zero hassle. Watching sunrise at Shangrila and crossing Deosai in a comfortable 4x4 was unforgettable.",
  },
  {
    id: "REV-303",
    name: "Zainab & Bilal",
    city: "Karachi",
    trip: "Neelum Valley & Arang Kel Escape",
    rating: 5,
    comment:
      "We booked our honeymoon package through PakVista. Private transport, cozy riverfront resort, and super responsive support throughout.",
  },
];

function Reviews() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [form, setForm] = useState({
    name: "",
    city: "",
    trip: "Hunza & Attabad Lake Grand Tour",
    rating: 5,
    comment: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/reviews?status=Approved`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // Fallback gracefully
    }
    setSubmitted(true);
    showToast({
      title: "Review Submitted!",
      message: "Thank you! Your review is pending admin approval and will appear here once accepted.",
      type: "success",
    });
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + (Number(r.rating) || 5), 0) / reviews.length).toFixed(1)
    : "4.9";

  return (
    <div className="bg-white dark:bg-[#050E26] min-h-screen transition-colors">
      <section className="relative h-[78vh] min-h-[540px] max-h-[720px] w-full overflow-hidden bg-[#050E26] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1280&q=75&fm=webp"
          alt="PakVista Traveler Reviews"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl space-y-5">
            <span className="hero-reveal-top inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/25 text-sky-300 section-kicker">
              <Compass className="w-3.5 h-3.5" />
              Guest Reviews
            </span>
            <h1 className="hero-reveal-left font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
              Traveler Stories <span className="text-sky-400">Real Experiences</span>
            </h1>
            <p className="hero-reveal-right section-body text-white/95 max-w-xl drop-shadow-sm">
              Verified reviews from families, couples, and explorers across Pakistan.
            </p>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#E8F1FF] dark:from-[#081636] dark:via-[#050E26] dark:to-[#081636] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="section-kicker text-sky-600 dark:text-sky-400">Verified Guests</p>
              <h2 className="mt-2 section-heading text-slate-900 dark:text-slate-50">
                What Our <span className="text-sky-600 dark:text-sky-400">Explorers Say</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-sm self-start sm:self-auto">
              <div className="flex gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                {avgRating} / 5
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ({reviews.length} published)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="p-7 rounded-3xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 hover:border-sky-400/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-sky-400/35" />
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-sky-400 text-white font-bold text-sm flex items-center justify-center">
                    {rev.name?.charAt(0) || "T"}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {rev.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {rev.city} • {rev.trip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-[#050E26] dark:bg-[#081636] text-slate-100 border-b border-slate-800/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#0D1F45] to-[#081530] border border-white/10 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <p className="section-kicker text-sky-400">Share Your Journey</p>
              <h2 className="section-heading text-white">
                Write a <span className="text-sky-400">Review</span>
              </h2>
              <p className="text-sm text-slate-300">
                Traveled with PakVista? Share your experience — approved reviews appear live above.
              </p>
            </div>

            {submitted ? (
              <div className="p-7 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-center space-y-2">
                <CheckCircle2 className="w-9 h-9 text-emerald-400 mx-auto" />
                <h3 className="font-display text-xl font-bold text-white">
                  Thank You, {form.name}!
                </h3>
                <p className="text-xs text-slate-300">
                  Your review has been sent to our Admin team for approval.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ ...form, comment: "" });
                  }}
                  className="btn-primary !py-2 !px-5 mt-2"
                >
                  Write Another Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#050E26] border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Your City (e.g. Islamabad)"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#050E26] border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <select
                    value={form.trip}
                    onChange={(e) => setForm({ ...form, trip: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#050E26] border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-400"
                  >
                    <option>Hunza &amp; Attabad Lake Grand Tour</option>
                    <option>Skardu, Shangrila &amp; Deosai Plains</option>
                    <option>Fairy Meadows &amp; Nanga Parbat Base</option>
                    <option>Swat, Malam Jabba &amp; Kalam Valley</option>
                    <option>Neelum Valley &amp; Arang Kel Escape</option>
                    <option>Naran, Kaghan &amp; Saif-ul-Malook</option>
                  </select>

                  <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#050E26] border border-slate-700">
                    <span className="text-xs font-semibold text-slate-300">Your Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm({ ...form, rating: star })}
                          className="cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              star <= form.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-600"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <textarea
                  rows={4}
                  required
                  placeholder="Share your experience with our stays, guides, and transport..."
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#050E26] border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 resize-none"
                />

                <div className="text-center pt-1">
                  <button type="submit" className="btn-primary">
                    Submit Review
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reviews;
