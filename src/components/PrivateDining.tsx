import Image from "next/image";
import Link from "next/link";
import { Crown, Lock, Clock, Ship, ArrowRight, Sparkles } from "lucide-react";

export default function PrivateDining() {
  const highlights = [
    { icon: Crown, label: "Max 8 Convivials", desc: "Intimate heritage table" },
    { icon: Lock, label: "Total Floor Seclusion", desc: "Private floor & terrace" },
    { icon: Clock, label: "Single Seating / Evening", desc: "Never turned or rushed" },
    { icon: Ship, label: "Private Teak Barge Arrival", desc: "Silent electric river transit" },
  ];

  return (
    <section
      id="private-haveli"
      className="w-full bg-surface-container py-space-xl border-y border-surface-container-high"
      aria-label="Private Haveli and Sovereign Dining Experience"
    >
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="bg-surface shadow-xl p-6 sm:p-space-lg md:p-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-center border border-surface-container ring-1 ring-secondary/20">
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary tracking-[0.28em] uppercase font-semibold">
              <span className="font-serif text-xs text-secondary">◊</span>
              <span>The Sovereign Chambers · 1785 Chunar Stone</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-headline-xl text-on-surface leading-tight">
              The Ahilyabai Royal Loggia
            </h3>

            <p className="font-body-md text-on-surface-variant leading-relaxed font-light">
              Carved out of single-quarry Chunar sandstone in 1785 and preserved
              as a private salon for up to eight guests. Offers an uncompromised
              panoramic elevation overlooking both the holy convergence and the
              nightly river Aarti ceremony. Includes bespoke harpist accompaniment
              and a dedicated private cellar sommelier.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 p-3 bg-surface-container-low border border-surface-container hover:border-secondary/40 transition-colors"
                  >
                    <div className="p-1.5 bg-surface rounded-full border border-surface-container text-secondary shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-label-md text-xs font-semibold text-on-surface block tracking-wide">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-on-surface-variant font-light">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="#booking-monolith"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.2em] hover:bg-surface-variant hover:text-on-surface transition-all border border-primary shadow-sm hover:border-secondary/50 focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>Inquire Royal Loggia Access</span>
                <ArrowRight className="w-3.5 h-3.5 text-secondary transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <span className="text-xs text-on-surface-variant font-label-caps uppercase tracking-wider">
                Strict 45-day lead time
              </span>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="lg:col-span-6 relative mt-4 lg:mt-0">
            <div className="relative w-full h-[340px] sm:h-[420px] overflow-hidden bg-primary shadow-xl border border-surface-container group">
              <Image
                src="/images/ahilyabai-loggia.jpg"
                alt="Intimate candlelit private stone palace chamber dining table setup inside a heritage haveli in Varanasi with arched sandstone jharokha balconies overlooking the distant illuminated holy ghats at night."
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center filter saturate-[0.96] contrast-[1.02] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent pointer-events-none" />

              {/* Floating Reserved Tag */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto luxury-glass px-5 py-3.5 shadow-xl border border-secondary/40">
                <div className="flex items-center gap-2 mb-0.5">
                  <Sparkles className="w-3 h-3 text-secondary animate-pulse" />
                  <p className="font-label-caps text-[10px] text-secondary tracking-widest uppercase font-semibold">
                    EXCLUSIVE ALLOCATION
                  </p>
                </div>
                <p className="font-serif text-sm sm:text-base text-on-surface font-normal">
                  One Table · Sunset Aarti or Nocturne Seclusion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
