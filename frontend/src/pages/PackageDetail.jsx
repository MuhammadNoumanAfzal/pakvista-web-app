import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Mountain,
  Phone,
  ShieldCheck,
  Star,
  Users,
  XCircle,
  Compass,
} from "lucide-react";
import { getPackageById, packagesData } from "../data/packagesData";
import { useToast } from "../context/ToastContext";

function PackageDetail() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [allPackages, setAllPackages] = useState(packagesData);
  const [loadingPkg, setLoadingPkg] = useState(true);
  const pkg = allPackages.find((item) => item.id === id) || getPackageById(id);

  useEffect(() => {
    setLoadingPkg(true);
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/packages`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setAllPackages(data);
      })
      .catch(() => {})
      .finally(() => setLoadingPkg(false));
  }, [id]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [guests, setGuests] = useState(2);
  const [bookingForm, setBookingForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    pickupTime: "06:00 AM — Islamabad (F-7)",
    notes: "",
  });
  const [booked, setBooked] = useState(false);

  const gallery = pkg?.gallery || [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSlideIndex(0);
    setBooked(false);
  }, [id]);

  useEffect(() => {
    if (!gallery.length || paused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % gallery.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [gallery.length, paused]);

  if (!pkg && loadingPkg) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-white dark:bg-[#050E26] px-4">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 mx-auto rounded-full border-4 border-sky-200 border-t-sky-600 animate-spin" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Loading tour package details...
          </p>
        </div>
      </section>
    );
  }

  if (!pkg) {
    return (
      <section className="py-28 bg-white dark:bg-[#050E26] text-center px-4">
        <div className="max-w-lg mx-auto space-y-5">
          <p className="section-kicker text-sky-600 dark:text-sky-400">404 Not Found</p>
          <h1 className="section-heading text-slate-900 dark:text-slate-50">
            Package Not Found
          </h1>
          <p className="section-body text-slate-600 dark:text-slate-300">
            The tour package you are looking for may have been moved or is no longer available.
          </p>
          <Link to="/packages" className="btn-primary mt-2">
            <ArrowLeft className="w-4 h-4" />
            Back to All Packages
          </Link>
        </div>
      </section>
    );
  }

  const relatedPackages = allPackages.filter((item) => item.id !== pkg.id).slice(0, 3);
  const totalAmount = pkg.price * guests;

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${import.meta.env.VITE_API_URL || (import.meta.env.VITE_API_URL || "http://localhost:5000/api")}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: bookingForm.fullName,
          email: bookingForm.email,
          phone: bookingForm.phone,
          packageId: pkg.id,
          packageName: pkg.title,
          travelDate: bookingForm.travelDate,
          pickupTime: bookingForm.pickupTime,
          guests,
          pricePerPerson: pkg.price,
          amount: totalAmount,
        }),
      });
    } catch {
      // Proceed gracefully even if backend is offline
    }
    setBooked(true);
    showToast({
      title: "Booking Confirmed!",
      message: `${bookingForm.fullName}, your ${pkg.title} request for ${guests} guest(s) on ${bookingForm.travelDate} (${bookingForm.pickupTime}) is saved.`,
      type: "success",
    });
  };

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#050E26] min-h-screen transition-colors">
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative h-[480px] sm:h-[540px] w-full overflow-hidden bg-[#050E26]"
      >
        {gallery.map((imgUrl, idx) => (
          <div
            key={imgUrl}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIndex ? "opacity-100 z-0" : "opacity-0 pointer-events-none"
            }`}
          >
            <img
              src={imgUrl}
              alt={`${pkg.title} slide ${idx + 1}`}
              className={`w-full h-full object-cover ${
                idx === slideIndex ? "animate-ken-burns" : ""
              }`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050E26]/85 via-[#050E26]/20 to-transparent z-[1]" />
        <div className="absolute right-6 bottom-14 z-20 hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
            }
            aria-label="Previous destination photo"
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIndex((prev) => (prev + 1) % gallery.length)}
            aria-label="Next destination photo"
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between pt-8 pb-14">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-xs font-semibold hover:bg-sky-500 hover:border-sky-500 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Packages
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-sky-500/25 backdrop-blur-md border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-wider">
                {pkg.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow">
              {pkg.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-400" />
                {pkg.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-400" />
                {pkg.groupSize}
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Mountain className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Altitude
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{pkg.altitude}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Best Season
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{pkg.bestSeason}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Departure
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{pkg.departure}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Category
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{pkg.category}</p>
            </div>
          </div>
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-3 gap-4">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  className={`group relative h-24 sm:h-32 rounded-2xl overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                    slideIndex === idx
                      ? "border-sky-500 ring-4 ring-sky-500/20 scale-[1.02]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${pkg.title} view ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {slideIndex === idx && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-sky-400" />
                  )}
                </button>
              ))}
            </div>
            <div className="p-8 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 space-y-5">
              <div>
                <p className="section-kicker text-sky-600 dark:text-sky-400">Overview</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
                  About This Journey
                </h2>
              </div>
              <div className="section-body text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                {pkg.overview}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {pkg.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-semibold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-8 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 space-y-6">
              <div>
                <p className="section-kicker text-sky-600 dark:text-sky-400">Schedule</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Day-by-Day Itinerary
                </h2>
              </div>

              <div className="space-y-6 border-l-2 border-sky-500/30 pl-6 ml-2">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="relative">
                    <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-sky-500 ring-4 ring-white dark:ring-[#0A1938]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      {step.day}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 mt-0.5">
                      {step.title}
                    </h3>
                    <div className="mt-1.5 space-y-1 text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {(step.description || "").split("\n").map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {pkg.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                  Not Included
                </h3>
                <ul className="space-y-3">
                  {pkg.excluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <aside className="lg:sticky lg:top-28">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
              <div className="flex items-end justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Starting From
                  </span>
                  <p className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50">
                    {pkg.priceLabel}
                  </p>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">per person</span>
              </div>

              {booked ? (
                <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <h4 className="font-bold text-slate-900 dark:text-slate-50">
                    Booking Request Received!
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Our PakVista travel advisor will contact you shortly to confirm your{" "}
                    {guests}-guest itinerary.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBooked(false)}
                    className="mt-2 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    Modify Booking
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ayesha Khan"
                      value={bookingForm.fullName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, fullName: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={bookingForm.email}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, email: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+92 300 0000000"
                        value={bookingForm.phone}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, phone: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                        Departure Date
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingForm.travelDate}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, travelDate: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                        Pickup Time
                      </label>
                      <select
                        value={bookingForm.pickupTime}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, pickupTime: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                      >
                        <option>06:00 AM — Islamabad (F-7)</option>
                        <option>08:00 AM — Rawalpindi</option>
                        <option>10:00 PM — Lahore Overnight</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
                      Number of Travelers
                    </label>
                    <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#050E26] border border-slate-200 dark:border-slate-700">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-8 h-8 rounded-lg bg-white dark:bg-[#0A1938] border border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {guests} {guests === 1 ? "Guest" : "Guests"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        className="w-8 h-8 rounded-lg bg-white dark:bg-[#0A1938] border border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-500/10 border border-sky-200/70 dark:border-sky-500/20 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      Schedule: {pkg.duration} • Departure {pkg.departure}
                    </p>
                    <p>Best Season: {pkg.bestSeason} • Free rescheduling up to 7 days prior.</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      Estimated Total
                    </span>
                    <span className="font-display text-xl font-extrabold text-sky-600 dark:text-sky-400">
                      PKR {totalAmount.toLocaleString()}
                    </span>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Confirm Booking Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-sky-500" />
                  Need custom plan?
                </span>
                <a
                  href="tel:+923001234567"
                  className="font-semibold text-slate-900 dark:text-slate-200 hover:text-sky-500"
                >
                  +92 300 1234567
                </a>
              </div>
            </div>
          </aside>
        </div>
        <div className="mt-20 pt-14 border-t border-slate-200/80 dark:border-slate-800">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="section-kicker text-sky-600 dark:text-sky-400">More Adventures</p>
              <h2 className="mt-1 section-heading text-slate-900 dark:text-slate-50">
                You May Also <span className="text-sky-600 dark:text-sky-400">Like</span>
              </h2>
            </div>
            <Link to="/packages" className="text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPackages.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0A1938] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/75 text-sky-300 text-xs font-semibold">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.location} • {item.duration}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-slate-50">
                      {item.priceLabel}
                    </span>
                    <Link to={`/packages/${item.id}`} className="btn-primary !py-2 !px-4 !text-xs">
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PackageDetail;
