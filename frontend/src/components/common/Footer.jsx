import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Globe } from "lucide-react";
import pakvistaLogo from "../../assets/pakvista-logo.jpg";

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
  </svg>
);

const FOOTER_DATA = {
  ctaTitle: "Ready to explore\nsomething unforgettable?",
  ctaButton: { label: "Plan Your Trip", to: "/contact" },
  navLinks: [
    { label: "Home", to: "/" },
    { label: "Packages", to: "/packages" },
    { label: "Services", to: "/services" },
    { label: "Approach", to: "/approach" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
    { label: "Support", to: "/support" },
    { label: "Dashboard", to: "/dashboard" },
  ],
  legalLinks: [
    { label: "Privacy Policy", to: "/privacy-policy" },
    { label: "Support", to: "/support" },
  ],
  socials: [
    { label: "Facebook", Icon: FacebookIcon, href: "https://facebook.com" },
    { label: "Instagram", Icon: InstagramIcon, href: "https://instagram.com" },
    { label: "YouTube", Icon: YoutubeIcon, href: "https://youtube.com" },
    { label: "Website", Icon: Globe, href: "/" },
  ],
  tagline: "Curated journeys. Unforgettable horizons.",
  agencyNote:
    "PakVista is Pakistan's trusted travel & tourism partner crafting seamless mountain expeditions, luxury valley retreats, and family holidays across Gilgit-Baltistan, Swat, and Azad Kashmir.",
  coreValues: [
    {
      titleLine1: "Explore",
      titleLine2: "beyond limits",
      tag: "Our travel promise #1",
      buttonLabel: "Explore Packages",
      buttonTo: "/packages",
    },
    {
      titleLine1: "Comfort",
      titleLine2: "in every mile",
      tag: "Our travel promise #2",
      buttonLabel: "Explore Packages",
      buttonTo: "/packages",
    },
    {
      titleLine1: "Local",
      titleLine2: "at heart",
      tag: "Our travel promise #3",
      buttonLabel: "About PakVista",
      buttonTo: "/about",
    },
    {
      titleLine1: "Safety",
      titleLine2: "always first",
      tag: "Our travel promise #4",
      buttonLabel: "About PakVista",
      buttonTo: "/about",
    },
  ],
};

const SLIDE_PANELS = [
  { id: "one", left: "0%", restTop: "100%", activeTop: "-200px", height: "calc(100% + 200px)" },
  { id: "two", left: "25%", restTop: "120%", activeTop: "-240px", height: "calc(100% + 240px)" },
  { id: "three", left: "50%", restTop: "140%", activeTop: "-260px", height: "calc(100% + 260px)" },
  { id: "four", left: "75%", restTop: "160%", activeTop: "-280px", height: "calc(100% + 280px)" },
];

function getViewportTier(width) {
  if (width >= 1180) return "desktop";
  if (width >= 1004) return "tablet";
  return "mobile";
}

function SlideUpNavLink({ to, label, className = "" }) {
  return (
    <Link
      to={to}
      className={`group relative inline-block h-[29px] overflow-hidden text-[20px] leading-[1.2] tracking-[-0.02em] text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[22px] ${className}`}
    >
      <span className="block transition-transform duration-300 ease-in-out motion-safe:group-hover:-translate-y-[29px]">
        <span className="block h-[29px]">{label}</span>
        <span aria-hidden="true" className="block h-[29px] text-sky-400">
          {label}
        </span>
      </span>
    </Link>
  );
}

function GeometricMountainArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden h-[300px] w-full max-w-[420px] justify-self-end overflow-hidden md:block lg:h-[340px]"
    >
      <svg viewBox="0 0 1000 1000" fill="none" className="size-full overflow-visible">
        <defs>
          <pattern id="pakvista-grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="#94a3b8"
              strokeOpacity=".12"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="1000" height="1000" fill="url(#pakvista-grid)" />
        <path
          d="M 120 740 L 380 320 L 560 610 L 680 430 L 890 740 Z"
          stroke="#38bdf8"
          strokeOpacity="0.65"
          strokeWidth="4"
          strokeLinejoin="round"
          className="svg-draw-loop"
          style={{ "--path-len": 2300, animationDelay: "0s" }}
        />
        <path
          d="M 380 320 L 470 500 L 560 610"
          stroke="#93c5fd"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinejoin="round"
          className="svg-draw-loop"
          style={{ "--path-len": 600, animationDelay: "0.6s" }}
        />
        <path
          d="M 180 810 L 820 810 M 260 865 L 740 865 M 350 920 L 650 920"
          stroke="#38bdf8"
          strokeOpacity="0.5"
          strokeWidth="4"
          strokeLinecap="round"
          className="svg-draw-loop"
          style={{ "--path-len": 1500, animationDelay: "1.1s" }}
        />
        <path
          d="M 500 130 L 520 190 L 580 210 L 520 230 L 500 290 L 480 230 L 420 210 L 480 190 Z"
          stroke="#38bdf8"
          strokeOpacity="0.75"
          strokeWidth="3.5"
          strokeLinejoin="round"
          className="svg-draw-loop"
          style={{ "--path-len": 650, animationDelay: "1.5s" }}
        />
      </svg>
    </div>
  );
}

function Footer() {
  const [active, setActive] = useState(false);
  const [deactivating, setDeactivating] = useState(false);
  const [valueIndex] = useState(() => {
    try {
      const key = "pakvista-footer-value-index";
      const next = Number(window.sessionStorage.getItem(key) ?? "0");
      return Number.isInteger(next) && next >= 0 && next < FOOTER_DATA.coreValues.length
        ? next
        : 0;
    } catch {
      return 0;
    }
  });
  const [tier, setTier] = useState(() =>
    typeof window === "undefined" ? "desktop" : getViewportTier(window.innerWidth)
  );
  const deactivateTimerRef = useRef(null);
  const isOverlayFixed = active || deactivating;
  const currentCoreValue = FOOTER_DATA.coreValues[valueIndex];

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        "pakvista-footer-value-index",
        String((valueIndex + 1) % FOOTER_DATA.coreValues.length)
      );
    } catch {
      // Storage may be unavailable.
    }
  }, [valueIndex]);

  useEffect(() => {
    function handleResize() {
      setTier(getViewportTier(window.innerWidth));
    }
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openReveal = useCallback(() => {
    if (deactivateTimerRef.current) {
      window.clearTimeout(deactivateTimerRef.current);
      deactivateTimerRef.current = null;
    }
    setDeactivating(false);
    setActive(true);
  }, []);

  const closeReveal = useCallback(() => {
    setActive((wasActive) => {
      if (!wasActive) return false;
      setDeactivating(true);
      if (deactivateTimerRef.current) {
        window.clearTimeout(deactivateTimerRef.current);
      }
      deactivateTimerRef.current = window.setTimeout(() => {
        setDeactivating(false);
        deactivateTimerRef.current = null;
      }, 800);
      return false;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (deactivateTimerRef.current) {
        window.clearTimeout(deactivateTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeReveal();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, closeReveal]);

  function handlePointerEnter(event) {
    if (event.pointerType === "mouse") {
      openReveal();
    }
  }

  function handleTriggerClick() {
    if (active) closeReveal();
    else openReveal();
  }

  function handleOverlayPointerMove(event) {
    if (!active || event.pointerType !== "mouse") return;
    if (event.clientY < 120) return;
    const centerX = window.innerWidth / 2;
    const inSafeX = Math.abs(event.clientX - centerX) <= window.innerWidth * 0.46;
    const inSafeY = event.clientY >= window.innerHeight - 240;
    if (!inSafeX || !inSafeY) {
      closeReveal();
    }
  }

  const titleStyle = active
    ? {
        top: tier === "mobile" ? "45%" : "48%",
        transform: "translateY(-50%) scale(1)",
        color: "#0284c7",
      }
    : {
        top: tier === "mobile" ? "calc(100% - 62px)" : "calc(100% - 76px)",
        transform: "scale(0.76) translateY(0%)",
        transformOrigin: "center top",
        color: "#38bdf8",
      };

  const tagStyle = active
    ? tier === "mobile"
      ? { top: "29%", transform: "translateY(-50%) rotate(-3deg)" }
      : { top: "48%", transform: "translateY(-50%) rotate(7deg)" }
    : {
        top: "calc(100% + 700px)",
        transform: "translateY(0%) rotate(26deg)",
      };

  const buttonStyle = active
    ? { transform: "translateY(0%)" }
    : { transform: "translateY(600px)" };

  return (
    <footer id="footer-section" className="relative isolate bg-[#050E26] text-slate-100">
      <div className="relative overflow-hidden bg-[#050E26] text-slate-100">
        <div
          aria-hidden={!active}
          onPointerMove={handleOverlayPointerMove}
          onClick={(e) => {
            if (active && (e.target === e.currentTarget || e.target.closest("a"))) {
              closeReveal();
            }
          }}
          className={`left-0 bottom-0 h-screen w-full text-[#050E26] ${
            isOverlayFixed ? "fixed z-[999]" : "pointer-events-none absolute z-10"
          }`}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {SLIDE_PANELS.map((panel) => (
              <div
                key={panel.id}
                style={{
                  left: panel.left,
                  height: panel.height,
                  top: active ? panel.activeTop : panel.restTop,
                  transition: "top 800ms linear",
                }}
                className="absolute w-1/4 bg-white"
              />
            ))}
          </div>

          <div
            style={{
              ...titleStyle,
              transition: "all 900ms ease-in-out",
            }}
            className="font-display pointer-events-none absolute inset-x-0 z-20 mx-auto w-[92%] text-center text-[clamp(2.75rem,10vw,11rem)] leading-[1.05] font-bold tracking-[-0.045em]"
          >
            {currentCoreValue.titleLine1}
            <br />
            {currentCoreValue.titleLine2}
          </div>

          <div
            style={{
              ...tagStyle,
              transition: "all 900ms ease-in-out",
            }}
            className="pointer-events-none absolute inset-x-0 z-30 mx-auto w-max rounded-sm bg-[#050E26] px-4 py-2 text-sm leading-[1.1] font-bold tracking-[0.04em] text-white uppercase shadow-[0_10px_28px_rgba(5,14,38,0.22)] ring-2 ring-white sm:text-base"
          >
            {currentCoreValue.tag}
          </div>

          <div
            style={{
              ...buttonStyle,
              transition: "transform 900ms ease-in-out",
            }}
            className={`absolute inset-x-0 bottom-[20%] z-30 mx-auto text-center sm:bottom-[10%] ${
              active ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <Link
              to={currentCoreValue.buttonTo}
              onClick={closeReveal}
              tabIndex={active ? 0 : -1}
              className="btn-primary"
            >
              <span>{currentCoreValue.buttonLabel}</span>
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="relative border-b border-slate-800/80 px-6 pt-16 pb-20 sm:px-10 lg:pt-24 lg:pb-24">
          <div className="relative mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-[minmax(0,1fr)_360px] lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="relative z-10">
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] whitespace-pre-line text-slate-50">
                {FOOTER_DATA.ctaTitle}
              </h2>
              <div className="mt-10">
                <Link to={FOOTER_DATA.ctaButton.to} className="btn-primary">
                  {FOOTER_DATA.ctaButton.label}
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <GeometricMountainArtwork />
          </div>
        </div>
        <div className="relative px-6 pt-16 pb-32 sm:px-10 lg:pt-20 lg:pb-36">
          <div className="relative mx-auto grid max-w-[1061px] gap-12 lg:grid-cols-2 lg:gap-20">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-slate-800 lg:block"
            />

            <div className="flex flex-col justify-between gap-12">
              <nav aria-label="Footer navigation">
                <ul className="grid grid-cols-2 gap-x-12 gap-y-3.5">
                  {FOOTER_DATA.navLinks.map(({ label, to }) => (
                    <li key={label}>
                      <SlideUpNavLink to={to} label={label} />
                    </li>
                  ))}
                </ul>
              </nav>

              <ul className="flex flex-wrap items-center gap-4" aria-label="Social profiles">
                {FOOTER_DATA.socials.map(({ label, Icon, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-full border border-slate-700 text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950"
                    >
                      <Icon aria-hidden="true" className="w-4 h-4" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5">
                <nav aria-label="Legal links">
                  <ul className="flex flex-wrap items-center gap-6">
                    {FOOTER_DATA.legalLinks.map(({ label, to }) => (
                      <li key={label}>
                        <Link
                          to={to}
                          className="text-sm text-slate-400 transition-colors duration-300 hover:text-slate-100"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <p className="text-sm text-slate-400">{FOOTER_DATA.tagline}</p>
                <p className="text-sm text-slate-500">
                  © {new Date().getFullYear()} PakVista Travel &amp; Tourism. All rights reserved.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-10 lg:pl-4">
              <div>
                <Link
                  to="/"
                  aria-label="PakVista home"
                  className="inline-flex items-center gap-3 text-slate-50 font-display font-bold text-2xl tracking-tight"
                >
                  <img
                    src={pakvistaLogo}
                    alt="PakVista Logo"
                    className="w-11 h-11 rounded-xl object-cover ring-1 ring-white/20"
                  />
                  <span>
                    Pak<span className="text-sky-400">Vista</span>
                  </span>
                </Link>
                <p className="mt-6 max-w-[40ch] text-base leading-relaxed text-slate-300">
                  {FOOTER_DATA.agencyNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-slate-800/80 pt-8">
                <div>
                  <p className="section-kicker text-sky-400">Direct Contact</p>
                  <a
                    href="mailto:hello@pakvista.com"
                    className="mt-1.5 block text-lg font-medium text-slate-100 transition-colors hover:text-sky-400"
                  >
                    hello@pakvista.com
                  </a>
                  <a
                    href="tel:+923001234567"
                    className="mt-0.5 block text-sm text-slate-400 transition-colors hover:text-slate-100"
                  >
                    +92 300 1234567 • Islamabad, Pakistan
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onPointerEnter={handlePointerEnter}
          onClick={handleTriggerClick}
          aria-expanded={active}
          aria-label={`Reveal PakVista travel promise: ${currentCoreValue.titleLine1} ${currentCoreValue.titleLine2}`}
          className="absolute right-0 bottom-0 left-0 z-[1000] mx-auto h-[86px] w-[92%] translate-y-1/2 cursor-pointer border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 md:h-[122px]"
        />
      </div>
    </footer>
  );
}

export default Footer;
