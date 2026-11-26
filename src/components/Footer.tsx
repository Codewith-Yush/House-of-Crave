"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  X,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

const protocolModals: Record<string, { title: string; content: string }> = {
  sartorial: {
    title: "Sartorial Code",
    content:
      "House of Crave maintains an atmosphere of quiet elegance. Guests are requested to observe elegant formal or refined heritage festive attire. In deference to the contemplative sanctity of the stone pavilion, athletic wear, beach attire, and open rubber sandals are strictly restricted.",
  },
  provenance: {
    title: "Provenance Index",
    content:
      "All ingredients are sourced within a strict artisanal radius: cold-pressed mustard oil from Jaunpur cooperatives, wild winter dew collected from organic river farms, A2 Vedic milk from pasture-fed Gir cows, and 24-karat edible varq hand-beaten by traditional master craftsmen in the narrow lanes of Chowk.",
  },
  haveli: {
    title: "Private Haveli Hire",
    content:
      "The Ahilyabai Royal Loggia may be reserved in total seclusion for bespoke banquets, family celebrations, or discreet diplomat assemblies of up to eight guests. Inquiries must be made 45 days in advance via our Private Concierge Folio.",
  },
  press: {
    title: "Press & Architectural Folio",
    content:
      "For architectural features, editorial photography permits, and culinary media inquiries, please address the Atelier Press Desk directly at concierge@houseofcrave.in.",
  },
};

const protocolLinks = [
  { key: "sartorial", label: "Sartorial Code" },
  { key: "provenance", label: "Provenance Index" },
  { key: "haveli", label: "Private Haveli Hire" },
  { key: "press", label: "Press & Folio" },
];

const headingClass =
  "font-label-caps text-xs tracking-[0.22em] text-on-primary uppercase font-semibold mb-5 flex items-center gap-2.5";
const linkClass =
  "text-on-primary/70 hover:text-secondary-fixed-dim transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary-fixed-dim";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const openModal = (key: string) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setActiveModal(key);
  };

  const closeModal = useCallback(() => {
    setActiveModal(null);
    lastFocused.current?.focus();
  }, []);

  // Modal behaviour: Escape, focus trap, scroll lock, initial focus
  useEffect(() => {
    if (!activeModal) return;

    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        "button, [href], [tabindex]:not([tabindex='-1'])"
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeModal, closeModal]);

  const modal = activeModal ? protocolModals[activeModal] : null;

  return (
    <>
      <footer
        className="relative w-full bg-primary text-on-primary/70 overflow-hidden"
        aria-label="House of Crave Footer"
      >
        {/* Gold hairline + ambient glow */}
        <div
          className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute -top-48 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-secondary/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-gutter">
          {/* Reservation invitation band */}
          <div className="py-space-lg border-b border-on-primary/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-3 font-label-caps text-label-caps text-secondary-fixed-dim tracking-[0.28em] uppercase font-semibold">
                <span className="font-serif text-sm">◊</span>
                <span>An Evening Awaits</span>
              </div>
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-on-primary font-light leading-snug">
                Reserve your table above the{" "}
                <span className="italic text-secondary-fixed-dim">ghats</span>.
              </p>
            </div>
            <Link
              href="/#booking-monolith"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-secondary text-primary font-label-caps text-label-caps tracking-[0.2em] uppercase border border-secondary transition-all duration-300 hover:bg-transparent hover:text-on-primary hover:border-on-primary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed-dim focus-visible:ring-offset-2 focus-visible:ring-offset-primary self-start md:self-auto"
            >
              <span className="font-serif text-xs">◊</span>
              <span>Request Table Access</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Main columns */}
          <div className="py-space-lg grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-space-lg">
            {/* Brand */}
            <div className="md:col-span-4 space-y-4">
              <div className="font-serif text-2xl text-on-primary tracking-[0.2em] uppercase">
                {restaurantConfig.name}
              </div>
              <p className="font-label-caps text-xs text-secondary-fixed-dim tracking-[0.25em] uppercase font-semibold">
                {restaurantConfig.tagline}
              </p>
              <p className="font-body-sm text-body-sm leading-relaxed max-w-sm font-light">
                An architectural atelier on the sacred bends of Kashi. Consecrated
                to contemplative luxury, rare terroir, and quiet culinary ceremony.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2 text-xs font-label-caps text-secondary-fixed-dim uppercase tracking-widest">
                <span className="font-serif">◊</span>
                <span>{restaurantConfig.subheading}</span>
                <span className="text-on-primary/30">·</span>
                <span>EST. {restaurantConfig.establishedYear}</span>
              </div>
            </div>

            {/* Coordinates */}
            <div className="md:col-span-3">
              <h3 className={headingClass}>
                <MapPin className="w-3.5 h-3.5 text-secondary-fixed-dim" />
                Coordinates &amp; Waypoint
              </h3>
              <address className="not-italic space-y-1 font-body-sm">
                <p>{restaurantConfig.address.street}</p>
                <p>{restaurantConfig.address.quarter}</p>
                <p>
                  {restaurantConfig.address.city} {restaurantConfig.address.postalCode},{" "}
                  {restaurantConfig.address.country}
                </p>
              </address>
              <a
                href={restaurantConfig.contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-label-caps tracking-wider uppercase text-secondary-fixed-dim hover:text-on-primary transition-colors"
              >
                <span>{restaurantConfig.coordinates.dms}</span>
                <ArrowRight className="w-3 h-3" />
                <span className="sr-only">(opens in Google Maps)</span>
              </a>
            </div>

            {/* Concierge & hours */}
            <div className="md:col-span-3">
              <h3 className={headingClass}>
                <Phone className="w-3.5 h-3.5 text-secondary-fixed-dim" />
                Private Concierge
              </h3>
              <ul className="space-y-2.5 font-body-sm">
                <li>
                  <a
                    href={`tel:${restaurantConfig.contact.phoneRaw}`}
                    className={`inline-flex items-center gap-2 ${linkClass}`}
                  >
                    <Phone className="w-3.5 h-3.5 text-secondary-fixed-dim shrink-0" />
                    <span>Desk: {restaurantConfig.contact.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${restaurantConfig.contact.email}`}
                    className={`inline-flex items-center gap-2 break-all ${linkClass}`}
                  >
                    <Mail className="w-3.5 h-3.5 text-secondary-fixed-dim shrink-0" />
                    <span>{restaurantConfig.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={restaurantConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-label-caps uppercase tracking-wider text-secondary-fixed-dim hover:text-on-primary transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp Atelier Folio</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5 pt-5 border-t border-on-primary/15 text-xs space-y-1.5">
                <div className="flex items-center gap-2 text-on-primary font-semibold font-label-caps uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-secondary-fixed-dim" />
                  <span>{restaurantConfig.hours.operatingDays}</span>
                </div>
                <p>{restaurantConfig.hours.summary}</p>
                <p className="text-[11px] text-on-primary/50 font-light">
                  {restaurantConfig.hours.closedDays}
                </p>
              </div>
            </div>

            {/* Protocol & archive */}
            <div className="md:col-span-2">
              <h3 className={headingClass}>Protocol &amp; Archive</h3>
              <ul className="space-y-3 font-label-md text-xs">
                {protocolLinks.map((item) => (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => openModal(item.key)}
                      aria-haspopup="dialog"
                      className={`cursor-pointer text-left uppercase tracking-wider ${linkClass}`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Legal bar */}
          <div className="py-6 border-t border-on-primary/15 flex flex-col md:flex-row items-center justify-between gap-4 font-label-caps text-[10px] md:text-[11px] text-on-primary/50 tracking-[0.16em]">
            <div className="flex items-center gap-2 text-center md:text-left">
              <span className="text-secondary-fixed-dim font-serif">◊</span>
              <span>
                © {restaurantConfig.establishedYear} {restaurantConfig.legalEntity}. ALL
                RIGHTS RESERVED.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 uppercase">
              <Link href="/#story" className="hover:text-on-primary transition-colors">
                Architectural Archive
              </Link>
              <button
                type="button"
                onClick={() => openModal("sartorial")}
                aria-haspopup="dialog"
                className="uppercase hover:text-on-primary transition-colors"
              >
                Terms of Courtesy
              </button>
              <button
                type="button"
                onClick={() => openModal("provenance")}
                aria-haspopup="dialog"
                className="uppercase hover:text-on-primary transition-colors"
              >
                Terroir Ethics
              </button>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 text-secondary-fixed-dim hover:text-on-primary transition-colors"
              >
                <ArrowUp className="w-3 h-3" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Protocol dialog */}
      {modal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm animate-luxury-fade-in"
          onClick={closeModal}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="protocol-dialog-title"
            className="relative bg-surface border border-secondary/40 max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-luxury-fade-up ring-1 ring-secondary/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between border-b border-surface-container pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-secondary" />
                <h4
                  id="protocol-dialog-title"
                  className="font-serif text-xl tracking-wide text-on-surface"
                >
                  {modal.title}
                </h4>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="p-1.5 text-on-surface-variant hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="font-body-md text-on-surface-variant leading-relaxed font-light">
              {modal.content}
            </p>

            <div className="pt-1 text-right">
              <button
                type="button"
                onClick={closeModal}
                className="px-6 py-2.5 bg-primary text-on-primary font-label-caps uppercase tracking-widest text-xs border border-primary transition-colors hover:bg-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                Understood &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}