import Image from "next/image";
import Link from "next/link";
import { MapPin, ExternalLink, Navigation, Compass } from "lucide-react";
import { restaurantConfig } from "@/data/restaurant";

export default function LocationSection() {
  const { arrivalProtocol } = restaurantConfig;

  return (
    <section
      id="location"
      className="w-full bg-surface-container-low py-space-xl border-y border-surface-container"
      aria-label="Sanctuary Coordinates and River Arrival Protocol"
    >
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-center">
          {/* Left Text Block */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary tracking-[0.28em] uppercase font-semibold">
              <Compass className="w-3.5 h-3.5 text-secondary" />
              <span>Private Arrival Guidance</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-headline-lg text-on-surface leading-tight">
              {arrivalProtocol.title}
            </h3>

            <p className="font-body-md text-on-surface-variant leading-relaxed font-light">
              {arrivalProtocol.description}
            </p>

            {/* Protocol Steps with Connected Timeline */}
            <div className="relative pl-2 space-y-4 pt-2">
              {arrivalProtocol.steps.map((item, idx) => (
                <div key={item.step} className="relative flex items-start gap-3.5 group">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-surface text-secondary border border-secondary/40 font-label-caps text-xs font-bold shrink-0 shadow-xs group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                    {item.step}
                  </div>
                  <div className="pt-0.5">
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Coordinates Link */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href={restaurantConfig.contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-surface text-on-surface font-label-caps text-label-caps uppercase tracking-[0.16em] border border-surface-container-high hover:border-secondary hover:text-secondary transition-all shadow-xs"
              >
                <MapPin className="w-3.5 h-3.5 text-secondary" />
                <span>Open Cartography</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-3 text-on-surface-variant hover:text-on-surface font-label-caps text-label-caps uppercase tracking-[0.16em] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-secondary" />
                <span>Concierge Escort</span>
              </Link>
            </div>
          </div>

          {/* Right Map / Waypoint Visual */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-[340px] sm:h-[420px] bg-primary shadow-xl overflow-hidden border border-surface-container ring-1 ring-secondary/20 group">
              <Image
                src="/images/varanasi-waypoint.jpg"
                alt="Cartographic architectural navigation map sketch of Varanasi Ganges riverfront from Assi Ghat to Ahilyabai Ghat and Rajghat."
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center filter saturate-[0.95] contrast-[1.04] transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-primary/15 pointer-events-none"></div>

              {/* Waypoint Plaque Label */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto luxury-glass px-5 py-3 font-label-caps text-label-caps text-on-surface tracking-widest uppercase shadow-xl border border-secondary/40 flex items-center gap-2.5">
                <span className="text-secondary font-serif text-sm">◊</span>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-secondary">
                    {restaurantConfig.coordinates.label}
                  </span>
                  <span className="text-[9px] text-outline font-mono">
                    {restaurantConfig.coordinates.dms}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
