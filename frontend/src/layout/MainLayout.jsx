import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function MainLayout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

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

  // High-end Lenis Smooth Scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to top immediately on route change + attach slower scroll-reveal observer
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const sections = Array.from(document.querySelectorAll("main section"));
    // Skip the first hero section and any sticky scroll-stats section
    const targets = sections.filter(
      (el, idx) => idx > 0 && !el.classList.contains("h-[320svh]")
    );

    targets.forEach((el) => {
      el.classList.add("reveal-section");
      el.classList.remove("reveal-visible");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -100px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white dark:bg-[#050E26] text-slate-700 dark:text-slate-200 transition-colors duration-300">
      <Navbar />
      <main className={`flex-1 ${hasHeroHeader ? "" : "pt-20"}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
