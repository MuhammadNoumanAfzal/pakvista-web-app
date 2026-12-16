import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Moon, ShoppingBag, Sun } from "lucide-react";
import { useCart } from "../../context/CartContext";
import pakvistaLogo from "../../assets/pakvista-logo.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Packages", path: "/packages" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Reviews", path: "/reviews" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const { totalItems, setCartOpen } = useCart();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 24 : false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  // Sliding hover bubble state for desktop pill nav
  const navListRef = useRef(null);
  const itemRefs = useRef({});
  const [bubble, setBubble] = useState({ left: 0, width: 0, visible: false });

  const hasHeroHeader =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/services" ||
    pathname === "/approach" ||
    pathname === "/contact" ||
    pathname === "/packages" ||
    pathname === "/support" ||
    pathname === "/privacy-policy" ||
    pathname === "/reviews" ||
    pathname.startsWith("/blog");

  const isSolid = scrolled || !hasHeroHeader || menuOpen;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change & Escape key
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Snap bubble to active route by default
  const moveBubbleTo = (path) => {
    const el = itemRefs.current[path];
    if (!el) {
      setBubble((b) => ({ ...b, visible: false }));
      return;
    }
    setBubble({
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  };

  useEffect(() => {
    const activeItem = navItems.find((item) =>
      item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
    );
    if (activeItem) {
      moveBubbleTo(activeItem.path);
    } else {
      setBubble((b) => ({ ...b, visible: false }));
    }
  }, [pathname]);

  const resetBubbleToActive = () => {
    const activeItem = navItems.find((item) =>
      item.path === "/" ? pathname === "/" : pathname.startsWith(item.path)
    );
    if (activeItem) moveBubbleTo(activeItem.path);
    else setBubble((b) => ({ ...b, visible: false }));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-[84px] items-center px-4 text-white transition-all duration-300 sm:h-[92px] sm:px-8 ${
        isSolid
          ? "bg-[#080e22]/95 shadow-lg shadow-blue-950/20 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="PakVista home"
          className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white shrink-0"
        >
          <img
            src={pakvistaLogo}
            alt="PakVista"
            className="w-10 h-10 rounded-xl object-cover shadow-md shadow-blue-950/40 ring-1 ring-white/20"
          />
          <span>
            Pak<span className="text-sky-400">Vista</span>
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          onMouseLeave={resetBubbleToActive}
          className="hidden lg:block rounded-full border border-white/15 bg-[#0f1a38]/85 p-1.5 shadow-inner shadow-black/30 backdrop-blur-md"
        >
          <ul ref={navListRef} className="relative flex items-center gap-1">
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${bubble.left}px, 0, 0)`,
                width: `${bubble.width}px`,
                opacity: bubble.visible ? 1 : 0,
              }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-blue-600/80 to-sky-500/80 shadow-md shadow-sky-500/20 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {navItems.map(({ path, label }) => (
              <li
                key={path}
                ref={(el) => {
                  itemRefs.current[path] = el;
                }}
                onMouseEnter={() => moveBubbleTo(path)}
                className="relative z-10"
              >
                <NavLink
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    `group block rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                      isActive ? "text-white" : "text-slate-200 hover:text-white"
                    }`
                  }
                >
                  <span className="block h-5 overflow-hidden leading-5">
                    <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-5">
                      <span className="block h-5">{label}</span>
                      <span aria-hidden="true" className="block h-5 text-white">
                        {label}
                      </span>
                    </span>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open Trip Cart"
            className="relative grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-sky-500 hover:border-sky-400"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-400 text-[#050E26] text-[10px] font-extrabold flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Dark Mode"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-sky-500 hover:border-sky-400"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/contact"
            className="group hidden sm:inline-flex min-h-10 items-center gap-2.5 rounded-full border border-sky-300/35 bg-sky-400/15 pl-4 pr-1.5 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-400/25"
          >
            <span>Book a Trip</span>
            <span className="relative grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-sky-300 text-[#050E26]">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
              <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative z-50 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 lg:hidden"
          >
            <span
              className={`absolute h-0.5 w-4 rounded-full bg-sky-200 transition-transform duration-300 ${
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-4 rounded-full bg-sky-200 transition-transform duration-300 ${
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex h-dvh flex-col justify-between overflow-y-auto bg-[#080e22]/98 px-6 pt-24 pb-8 text-white backdrop-blur-xl lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-blue-600/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-sky-500/15 blur-3xl"
          />

          <nav aria-label="Mobile navigation" className="relative z-10">
            <p className="mb-4 text-[11px] font-bold tracking-[0.18em] text-sky-400/80 uppercase">
              Navigation
            </p>
            <ul className="divide-y divide-white/10">
              {navItems.map(({ path, label }, index) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-center justify-between py-3.5 text-2xl font-display font-semibold tracking-tight transition-colors ${
                        isActive ? "text-sky-400" : "text-white/85 hover:text-white"
                      }`
                    }
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-medium text-sky-400/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{label}</span>
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-sky-300">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 mt-6 space-y-4 border-t border-white/10 pt-5">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full"
            >
              <span>Book a Trip</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <a href="mailto:hello@pakvista.com" className="hover:text-white">
                hello@pakvista.com
              </a>
              <span>PakVista Travel &amp; Tourism</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
