import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { fullMenuCategories, signatureDishes } from "@/data/menu";
import { restaurantConfig } from "@/data/restaurant";
import { Leaf, Wine, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Gastronomie & Degustation Folio",
  description:
    "Explore the 11-sequence riverine tasting journey at House of Crave. Rare Purvanchal micro-terroirs, Vedic botanicals, and classical French culinary technique.",
};

export default function MenuPage() {
  return (
    <div className="w-full">
      {/* Editorial Header */}
      <section className="max-w-7xl mx-auto px-gutter py-12 md:py-16 text-center space-y-4 animate-luxury-fade-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-surface-container text-secondary font-label-caps text-label-caps tracking-[0.25em] uppercase rounded-full border border-secondary/25 shadow-xs">
          <span className="font-serif text-xs text-secondary">◊</span>
          <span>Gastronomie · Seasonal Folio</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-on-surface font-normal tracking-tight">
          The Riverine <span className="italic font-light text-secondary">Degustation</span>
        </h1>

        <p className="font-body-lg text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
          An eleven-sequence meditation on the terroir of ancient Kashi. Sourced
          within sixty miles of the holy bend, each course is synchronized with the
          twilight bells of Ahilyabai Ghat.
        </p>

        {/* Pricing & Notice Monolith */}
        <div className="max-w-xl mx-auto bg-surface-container-low p-6 border border-surface-container text-center space-y-2 mt-6 shadow-sm ring-1 ring-secondary/20">
          <div className="font-label-caps text-xs text-secondary tracking-[0.22em] uppercase font-semibold">
            {restaurantConfig.pricing.curatedDegustationName}
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-on-surface">
            {restaurantConfig.pricing.indicativePricePerGuest}{" "}
            <span className="text-xs font-sans font-normal text-on-surface-variant">
              / Guest · {restaurantConfig.pricing.sequencesCount}
            </span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed font-light">
            {restaurantConfig.pricing.pricingDisclaimer}
          </p>
        </div>
      </section>

      {/* Featured Signature Works Showcase */}
      <section className="w-full bg-surface-container-low/70 py-12 md:py-16 border-y border-surface-container">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="text-center mb-10 space-y-2">
            <span className="font-label-caps text-label-caps text-secondary tracking-[0.28em] uppercase font-semibold block">
              Atelier Highlights
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-on-surface">
              Signature Sequentiae
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {signatureDishes.map((dish) => (
              <div
                key={dish.id}
                className="bg-surface border border-surface-container hover:border-secondary/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group overflow-hidden hover:-translate-y-0.5"
              >
                <div className="relative w-full h-56 bg-primary overflow-hidden">
                  {dish.image && (
                    <Image
                      src={dish.image}
                      alt={dish.imageAlt || dish.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center filter saturate-[0.98] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute top-3 left-3 luxury-glass text-on-surface font-label-caps text-[10px] uppercase tracking-wider px-2.5 py-1 border border-surface-container">
                    {dish.sequenceTag}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-primary/80 text-on-primary font-serif text-sm px-2.5 py-1">
                    {dish.indicativePrice}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl text-on-surface">
                      {dish.name}
                    </h3>
                    <p className="font-body-sm text-on-surface-variant mt-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-surface-container space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {dish.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-2.5 py-0.5 bg-surface-container text-[10px] font-label-sm uppercase tracking-wider text-on-surface-variant"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                    {dish.pairing && (
                      <div className="flex items-center gap-1.5 text-[11px] font-label-caps text-secondary uppercase tracking-wider font-medium">
                        <Wine className="w-3 h-3 text-secondary shrink-0" />
                        <span className="truncate">{dish.pairing}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Categories */}
      <section className="max-w-5xl mx-auto px-gutter py-16 space-y-16">
        {fullMenuCategories.map((category) => (
          <div key={category.id} className="space-y-6">
            {/* Category Header */}
            <div className="border-b border-surface-container pb-4 text-center sm:text-left">
              <span className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.25em] font-semibold block mb-1">
                Sequence Division
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-on-surface">
                {category.title}
              </h2>
              <p className="font-body-sm text-on-surface-variant mt-1 font-light">
                {category.subtitle}
              </p>
            </div>

            {/* Category Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface p-6 sm:p-7 border border-surface-container hover:border-secondary/40 transition-all duration-300 space-y-3 shadow-xs hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      {item.sequenceTag && (
                        <span className="font-label-caps text-[10px] text-secondary tracking-widest uppercase block mb-1">
                          {item.sequenceTag}
                        </span>
                      )}
                      <h3 className="font-serif text-lg sm:text-xl text-on-surface">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-serif text-lg text-secondary shrink-0">
                      {item.indicativePrice}
                    </span>
                  </div>

                  <p className="font-body-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-surface-container text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {item.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-2 py-0.5 bg-surface-container-low text-[10px] font-label-sm uppercase tracking-wider text-on-surface-variant"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>

                    {item.dietary && (
                      <div className="flex items-center gap-1.5">
                        {item.dietary.map((d) => (
                          <span
                            key={d}
                            className="text-[10px] font-label-caps uppercase tracking-wider text-outline px-1.5 py-0.5 bg-surface-container"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {item.pairing && (
                    <div className="flex items-center gap-1.5 pt-1 text-[11px] text-secondary font-label-caps uppercase tracking-wider font-medium">
                      <Wine className="w-3 h-3 text-secondary" />
                      <span>{item.pairing}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Dietary & Allergy Notice */}
        <div className="p-8 bg-surface-container-low border border-surface-container space-y-3 text-center max-w-2xl mx-auto shadow-sm ring-1 ring-secondary/20">
          <div className="flex items-center justify-center gap-2 text-secondary font-label-caps text-xs uppercase tracking-wider font-semibold">
            <Leaf className="w-4 h-4 text-secondary" />
            <span>Terroir & Dietary Provisions</span>
          </div>
          <p className="font-body-sm text-on-surface-variant leading-relaxed font-light">
            Our atelier crafts an equally rigorous Plant-Based and Sattvic
            adaptation of each sequence upon forty-eight hours advance notice.
            Please communicate all allergy provisos upon reservation allocation.
          </p>
          <div className="pt-4">
            <Link
              href="/#booking-monolith"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.2em] hover:bg-surface-variant hover:text-on-surface transition-colors border border-primary shadow-sm"
            >
              <span>Request Degustation Allocation</span>
              <ArrowRight className="w-3.5 h-3.5 text-secondary" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
