"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, Calendar } from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

const navLinks = [
  { label: "L'Atelier", href: "/#atelier" },
  { label: "Gastronomie", href: "/menu" },
  { label: "Ghat Horizon", href: "/#story" },
  { label: "Private Haveli", href: "/#private-haveli" },
  { label: "Reservations", href: "/#booking-monolith" },
  { label: "Concierge", href: "/contact" },
];

// Section ids on the home page that the hash links point to
const sectionIds = navLinks
  .filter((l) => l.href.startsWith("/#"))
  .map((l) => l.href.slice(2));

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Transparent only over the video hero; solid everywhere else
  const overHero = isHome && !isScrolled && !mobileMenuOpen;

  // Scroll state + reading-progress hairline
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setIsScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight the home-page section currently in view
  useEffect(() => {
    if (!isHome) {
      setActiveSection(null);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  // Close the mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close on Escape, and when resizing up to desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (href: string) => {
    if (href.startsWith("/#")) return isHome && activeSection === href.slice(2);
    return pathname === href;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Architectural ribbon — collapses once the page scrolls */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isScrolled && !mobileMenuOpen ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div
          className={`w-full border-b py-1.5 backdrop-blur-md transition-colors duration-500 ${
            overHero
              ? "bg-primary/35 border-on-primary/15 text-on-primary/80"
              : "bg-surface-container-low/95 border-surface-container text-on-surface-variant"
          }`}
        >
          <div className="max-w-7xl mx-auto px-gutter flex items-center justify-between font-label-caps tracking-[0.22em] uppercase text-[10px] md:text-[11px]">
            <span className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              <span className="hidden sm:inline">{restaurantConfig.coordinates.label} · </span>
              <span>{restaurantConfig.coordinates.dms}</span>
            </span>
            <span className="hidden md:inline-block text-secondary font-medium tracking-[0.2em]">
              SANCTUARY GASTRONOMIE · VARANASI
            </span>
            <span className="truncate ml-2 text-[10px]">{restaurantConfig.statusTag}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative w-full transition-all duration-500 ${
          overHero
            ? "bg-gradient-to-b from-primary/60 to-transparent"
            : "bg-surface/95 backdrop-blur-lg shadow-[0_4px_24px_rgba(0,0,0,0.07)] border-b border-surface-container"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-gutter flex items-center justify-between transition-all duration-500 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className="group flex flex-col justify-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            aria-label="House of Crave Home"
          >
            <span
              className={`font-serif text-lg sm:text-headline-sm tracking-[0.25em] uppercase transition-colors duration-300 group-hover:text-secondary ${
                overHero ? "text-on-primary" : "text-on-surface"
              }`}
            >
              {restaurantConfig.name}
            </span>
            <span className="font-label-caps text-[9px] sm:text-[10px] text-secondary tracking-[0.3em] uppercase mt-0.5">
              {restaurantConfig.subheading}
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-space-lg" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-1 font-label-md text-xs tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary ${
                    overHero
                      ? active
                        ? "text-on-primary font-semibold"
                        : "text-on-primary/75 hover:text-on-primary"
                      : active
                      ? "text-on-surface font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-secondary transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CTA, seal, hamburger */}
          <div className="flex items-center gap-3 md:gap-space-md">
            <Link
              href="/#booking-monolith"
              className={`hidden sm:inline-flex items-center justify-center font-label-caps text-label-caps uppercase px-6 py-3 tracking-[0.2em] border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                overHero
                  ? "text-on-primary border-on-primary/50 bg-primary/20 backdrop-blur-sm hover:bg-secondary hover:text-primary hover:border-secondary"
                  : "bg-primary text-on-primary border-primary shadow-sm hover:bg-surface-variant hover:text-on-surface hover:border-secondary/40"
              }`}
            >
              <span className="text-secondary mr-2 font-serif text-sm">◊</span>
              Reserve Table
            </Link>

            <div
              className={`hidden sm:flex items-center justify-center w-9 h-9 rounded-full border border-secondary/50 text-secondary font-serif text-xs font-semibold tracking-wider transition-colors duration-300 ${
                overHero ? "bg-primary/30 backdrop-blur-sm" : "bg-surface-container"
              }`}
              title="House of Crave Atelier Seal"
              aria-label="House of Crave Atelier Seal"
            >
              HC
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`lg:hidden p-2.5 transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                overHero ? "text-on-primary" : "text-on-surface"
              }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Reading progress hairline */}
        <div
          className={`absolute bottom-0 inset-x-0 h-[2px] transition-opacity duration-300 ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-secondary"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden fixed inset-0 -z-10 pt-32 bg-surface/98 backdrop-blur-xl overflow-y-auto animate-luxury-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="px-gutter pb-10 flex flex-col space-y-1 max-w-md mx-auto">
            <div className="text-center pb-5 mb-2 border-b border-surface-container">
              <span className="font-serif text-xl tracking-[0.25em] uppercase text-on-surface block">
                {restaurantConfig.name}
              </span>
              <span className="font-label-caps text-[10px] text-secondary tracking-[0.3em] uppercase">
                {restaurantConfig.tagline}
              </span>
            </div>

            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`font-label-md text-sm tracking-[0.22em] uppercase py-4 border-b border-surface-container/60 transition-colors flex items-center justify-between hover:text-secondary ${
                    active ? "text-secondary" : "text-on-surface"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-secondary font-serif text-xs">◊</span>
                </Link>
              );
            })}

            <div className="pt-6 flex flex-col gap-4">
              <Link
                href="/#booking-monolith"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-primary text-on-primary font-label-caps text-label-caps uppercase py-4 tracking-[0.22em] shadow-md hover:bg-surface-variant hover:text-on-surface transition-colors flex items-center justify-center gap-2 border border-primary"
              >
                <Calendar className="w-4 h-4 text-secondary" />
                <span>Reserve Table Access</span>
              </Link>

              <div className="flex items-center justify-around gap-2 pt-2 text-xs font-label-caps text-on-surface-variant uppercase tracking-wider">
                <a
                  href={`tel:${restaurantConfig.contact.phoneRaw}`}
                  className="flex items-center gap-1.5 py-2 hover:text-secondary transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-secondary" />
                  <span>Call Desk</span>
                </a>
                <span className="text-outline/40">|</span>
                <a
                  href={restaurantConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 py-2 hover:text-secondary transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-secondary" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}