import { useRef } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Ayesha Khan",
    initials: "AK",
    trip: "Hunza & Attabad Lake Tour • Islamabad",
    quote:
      "Everything from the hotel view in Karimabad to our guide's knowledge was spotless. Easily the smoothest family trip we have ever taken.",
  },
  {
    id: 2,
    name: "Hamza Tariq",
    initials: "HT",
    trip: "Skardu & Deosai Plains • Lahore",
    quote:
      "Transparent pricing and zero hassle. Watching sunrise at Shangrila and crossing Deosai in a comfortable 4x4 was unforgettable.",
  },
  {
    id: 3,
    name: "Zainab & Bilal",
    initials: "ZB",
    trip: "Neelum Valley Honeymoon • Karachi",
    quote:
      "We booked our honeymoon package through PakVista. Private transport, cozy riverfront resort, and super responsive support throughout.",
  },
  {
    id: 4,
    name: "Usman Farooq",
    initials: "UF",
    trip: "Fairy Meadows Expedition • Rawalpindi",
    quote:
      "The wooden huts facing Nanga Parbat and the bonfire night under the stars were magical. Our trek leader made sure everyone felt safe.",
  },
  {
    id: 5,
    name: "Sana & Ali",
    initials: "SA",
    trip: "Swat & Kalam Retreat • Faisalabad",
    quote:
      "Clean hotels, punctual driver, and kid-friendly stops at Malam Jabba and Mahodand Lake. Worth every single rupee.",
  },
  {
    id: 6,
    name: "Daniyal Ahmed",
    initials: "DA",
    trip: "Naran & Babusar Weekend • Peshawar",
    quote:
      "Quick weekend escape with friends — everything from Lake Saif-ul-Malook jeeps to meals was seamlessly arranged.",
  },
];

function TravelerQuote({ review, index }) {
  const figureRef = useRef(null);

  function followPointer(event) {
    if (event.pointerType !== "mouse" || !figureRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (0.5 - (event.clientY - rect.top) / rect.height) * 8;
    const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    figureRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function resetTilt() {
    if (!figureRef.current) return;
    figureRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div
      className={`w-[85%] shrink-0 snap-start md:w-auto ${
        index % 2 ? "md:col-start-3 md:translate-y-6" : "md:col-start-1"
      }`}
    >
      <div
        onPointerMove={followPointer}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        className="group grid h-full"
      >
        <figure
          ref={figureRef}
          className="relative flex flex-col rounded-3xl border border-sky-200/15 bg-gradient-to-b from-[#0F2147] to-[#081530] p-6 lg:p-8 text-white shadow-xl shadow-black/25 transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:border-sky-400/50"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/75 to-transparent"
          />

          <div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-amber-300">
            {Array.from({ length: 5 }, (_, star) => (
              <Star key={star} aria-hidden="true" className="w-4 h-4 fill-current" />
            ))}
          </div>

          <blockquote className="mt-5 text-base sm:text-lg leading-relaxed tracking-tight text-slate-100">
            &ldquo;{review.quote}&rdquo;
          </blockquote>

          <figcaption className="mt-auto flex items-center pt-6 gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-sky-400/15 border border-sky-400/25 text-xs font-bold text-sky-300"
            >
              {review.initials}
            </span>
            <div>
              <p className="font-semibold text-white text-sm">{review.name}</p>
              <p className="text-xs text-slate-400">{review.trip}</p>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section
      aria-labelledby="scroll-reviews-title"
      className="relative isolate py-12 sm:py-16 bg-[#050E26] dark:bg-[#081636] text-slate-100 transition-colors"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid auto-rows-fr grid-rows-[auto] gap-y-6 md:grid-rows-none md:grid-cols-[1fr_0.85fr_1fr] md:gap-x-6 lg:gap-x-10">
        <header className="mb-2 self-start text-center md:sticky md:top-[24svh] md:col-start-2 md:row-span-3 md:row-start-1">
          <p className="section-kicker inline-flex items-center gap-2 rounded-full bg-sky-500/15 border border-sky-400/25 px-4 py-1.5 text-sky-300">
            <span aria-hidden="true" className="size-2 rounded-full bg-sky-400" />
            Reviews
          </p>
          <h2 id="scroll-reviews-title" className="mt-3 section-heading text-slate-50">
            Hear from <span className="block text-sky-400">our explorers</span>
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0A1938] border border-slate-800 px-4 py-1.5 text-xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-white">4.9 / 5</span>
            <span className="text-slate-400">(1,200+ trips)</span>
          </div>
        </header>
        <div
          role="region"
          aria-label="Traveler reviews, swipe to see more"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-4 no-scrollbar md:hidden"
        >
          {reviews.map((review, index) => (
            <TravelerQuote key={review.id} review={review} index={index} />
          ))}
        </div>
        <div className="hidden md:contents">
          {reviews.map((review, index) => (
            <TravelerQuote key={review.id} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
