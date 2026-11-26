import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageCircle, MapPin, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Private Concierge & Waypoint Guidance",
  description:
    "Direct contact and river arrival protocols for House of Crave, Varanasi. Speak with our Maître d'Hôtel or access Google Maps cartography.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter py-12 md:py-16 text-center space-y-4 animate-luxury-fade-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-surface-container text-secondary font-label-caps text-label-caps tracking-[0.25em] uppercase rounded-full border border-secondary/25 shadow-xs">
          <span className="font-serif text-xs text-secondary">◊</span>
          <span>Private Atelier Folio</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-on-surface font-normal tracking-tight">
          Concierge & <span className="italic font-light text-secondary">Arrival Protocol</span>
        </h1>

        <p className="font-body-lg text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
          Due to the pedestrian sanctity of the ancient Varanasi ghats, access is
          strictly coordinated via our river transfer team or walking escort.
        </p>

        {/* Verification Alert Badge */}
        {!restaurantConfig.isVerified && (
          <div className="max-w-xl mx-auto p-4 bg-surface-container-high/60 border border-secondary/30 text-xs text-on-surface-variant text-center space-y-1 shadow-xs">
            <span className="font-label-caps text-secondary uppercase tracking-wider font-semibold block">
              [Notice for Restaurant Management]
            </span>
            <span className="font-light">
              Official verified contact details, license numbers, and GST/FSSAI registrations
              can be configured directly in <code>src/data/restaurant.ts</code>.
            </span>
          </div>
        )}
      </section>

      {/* 3-Column Concierge Cards */}
      <section className="max-w-7xl mx-auto px-gutter pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1: Direct Voice & WhatsApp */}
          <div className="bg-surface p-8 border border-surface-container hover:border-secondary/40 shadow-xs hover:shadow-md transition-all duration-300 space-y-4 hover:-translate-y-0.5">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-secondary border border-surface-container-high shadow-xs">
              <Phone className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <span className="font-label-caps text-[10px] text-secondary tracking-widest uppercase font-semibold">
                Voice & Telephony
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-on-surface">
                Atelier Desk
              </h2>
            </div>

            <p className="font-body-sm text-on-surface-variant leading-relaxed font-light">
              Available daily from 14:00 through midnight for table allocation
              inquiries and dietary alignment.
            </p>

            <div className="pt-2 space-y-2.5 font-label-md text-sm">
              <a
                href={`tel:${restaurantConfig.contact.phoneRaw}`}
                className="block text-on-surface hover:text-secondary font-medium transition-colors"
              >
                {restaurantConfig.contact.phone}
              </a>
              <a
                href={restaurantConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary hover:underline pt-1 text-xs font-label-caps uppercase tracking-wider font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp Folio</span>
              </a>
            </div>
          </div>

          {/* Card 2: Dispatch & Folio */}
          <div className="bg-surface p-8 border border-surface-container hover:border-secondary/40 shadow-xs hover:shadow-md transition-all duration-300 space-y-4 hover:-translate-y-0.5">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-secondary border border-surface-container-high shadow-xs">
              <Mail className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <span className="font-label-caps text-[10px] text-secondary tracking-widest uppercase font-semibold">
                Written Correspondence
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-on-surface">
                Maître d’Hôtel
              </h2>
            </div>

            <p className="font-body-sm text-on-surface-variant leading-relaxed font-light">
              For private salon allocations, press access, and custom cellar
              tastings. Responses dispatched within four solar hours.
            </p>

            <div className="pt-2 font-label-md text-sm">
              <a
                href={`mailto:${restaurantConfig.contact.email}`}
                className="text-on-surface hover:text-secondary font-medium transition-colors break-all"
              >
                {restaurantConfig.contact.email}
              </a>
            </div>
          </div>

          {/* Card 3: Waypoint & Hours */}
          <div className="bg-surface p-8 border border-surface-container hover:border-secondary/40 shadow-xs hover:shadow-md transition-all duration-300 space-y-4 hover:-translate-y-0.5">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-secondary border border-surface-container-high shadow-xs">
              <Clock className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <span className="font-label-caps text-[10px] text-secondary tracking-widest uppercase font-semibold">
                Sanctuary Hours
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-on-surface">
                Evening Services
              </h2>
            </div>

            <div className="space-y-1.5 text-xs text-on-surface-variant leading-relaxed">
              <p>
                <strong className="text-on-surface font-semibold">Sunset Service:</strong> {restaurantConfig.hours.sunsetService}
              </p>
              <p>
                <strong className="text-on-surface font-semibold">Nocturne Service:</strong> {restaurantConfig.hours.nocturneService}
              </p>
              <p className="pt-1 text-secondary font-medium font-label-caps uppercase tracking-wider">
                {restaurantConfig.hours.operatingDays}
              </p>
              <p className="text-outline font-light">{restaurantConfig.hours.closedDays}</p>
            </div>

            <div className="pt-2">
              <Link
                href="/#booking-monolith"
                className="inline-block px-6 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-variant hover:text-on-surface transition-colors text-xs border border-primary"
              >
                Reserve Allocation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cartographic Map & Barge Guidance */}
      <section className="w-full bg-surface-container-low py-16 border-t border-surface-container">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-4">
              <span className="font-label-caps text-label-caps text-secondary tracking-[0.25em] uppercase font-semibold block">
                The Water-Gate Arrival
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-on-surface">
                Sanctuary Coordinates
              </h2>
              <p className="font-body-md text-on-surface-variant leading-relaxed font-light">
                {restaurantConfig.address.fullFormatted}
              </p>

              <div className="p-4 bg-surface border border-surface-container space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-label-caps text-xs text-secondary uppercase tracking-wider font-semibold">
                  <MapPin className="w-4 h-4 text-secondary" />
                  <span>GPS Positioning: {restaurantConfig.coordinates.dms}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed font-light">
                  Our private electric river barge meets confirmed guests at Rajghat
                  Mooring exactly 45 minutes prior to twilight seating.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={restaurantConfig.contact.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.2em] hover:bg-surface-variant hover:text-on-surface transition-colors border border-primary shadow-sm"
                >
                  <MapPin className="w-4 h-4 text-secondary" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Right Map Image */}
            <div className="lg:col-span-7">
              <div className="relative w-full h-[360px] sm:h-[440px] bg-primary overflow-hidden shadow-xl border border-surface-container group ring-1 ring-secondary/20">
                <Image
                  src="/images/varanasi-waypoint.jpg"
                  alt="Minimalist architectural cartographic map of Varanasi riverfront from Assi Ghat to Rajghat."
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center filter saturate-[0.95] contrast-[1.04] transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
                <div className="absolute bottom-4 left-4 luxury-glass px-5 py-2.5 font-label-caps text-label-caps text-on-surface tracking-widest uppercase shadow-md border border-secondary/40 flex items-center gap-2">
                  <span className="text-secondary font-serif">◊</span>
                  <span className="text-[10px] sm:text-[11px] font-semibold">
                    {restaurantConfig.coordinates.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
