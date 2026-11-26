import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Wine, Utensils, type LucideIcon } from "lucide-react";
import { signatureDishes } from "@/data/menu";

type Dish = (typeof signatureDishes)[number];

/* ───────── Companion dish card (used for dishes 2 & 3) ───────── */
function CompanionCard({
  dish,
  eyebrow,
  PairingIcon,
}: {
  dish: Dish;
  eyebrow: string;
  PairingIcon: LucideIcon;
}) {
  return (
    <article className="group flex h-full flex-col bg-surface border border-surface-container hover:border-secondary/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden">
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-high">
        {dish.image && (
          <Image
            src={dish.image}
            alt={dish.imageAlt || dish.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center saturate-[0.98] transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute top-4 left-4 luxury-glass text-on-surface font-label-caps text-[10px] tracking-[0.2em] uppercase px-3 py-1 shadow-sm border border-secondary/30">
          {dish.sequenceTag}
        </div>
        <div className="absolute bottom-4 right-4 bg-primary/90 backdrop-blur-sm text-on-primary font-serif text-lg px-3.5 py-1 shadow-md border border-secondary/30">
          {dish.indicativePrice}
        </div>
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col p-6 sm:p-7 space-y-3">
        <span className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.25em] font-semibold">
          {eyebrow}
        </span>
        <h3 className="font-serif text-xl sm:text-2xl text-on-surface leading-snug">
          {dish.name}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {dish.description}
        </p>

        <ul className="flex flex-wrap gap-1.5 pt-2 mt-auto" aria-label="Ingredients">
          {dish.ingredients.map((ing) => (
            <li
              key={ing}
              className="px-2.5 py-0.5 bg-surface-container-low text-on-surface-variant font-label-sm text-[10px] tracking-wider uppercase border border-surface-container"
            >
              {ing}
            </li>
          ))}
        </ul>
      </div>

      {/* Pairing */}
      {dish.pairing && (
        <div className="px-6 sm:px-7 py-4 border-t border-surface-container text-xs text-secondary flex items-center gap-2 font-label-caps tracking-wider uppercase font-medium">
          <PairingIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{dish.pairing}</span>
        </div>
      )}
    </article>
  );
}

export default function SignatureDishes() {
  const [heroDish, malaiyoDish, confitDish] = signatureDishes;

  if (!heroDish) return null;

  const companions = [
    malaiyoDish && {
      dish: malaiyoDish,
      eyebrow: "Winter Dawn Ephemeral Foam",
      PairingIcon: Wine,
    },
    confitDish && {
      dish: confitDish,
      eyebrow: "Cold-Stream River Catch",
      PairingIcon: Utensils,
    },
  ].filter(Boolean) as { dish: Dish; eyebrow: string; PairingIcon: LucideIcon }[];

  return (
    <section
      className="w-full max-w-7xl mx-auto px-gutter py-space-xl"
      id="signature-works"
      aria-label="Signature Creations and Gastronomic Triptych"
    >
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg gap-5">
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-secondary/60" aria-hidden="true" />
            <div className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary tracking-[0.3em] uppercase font-semibold">
              <span className="font-serif text-xs">◊</span>
              <span>Selected Works · Acte III</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-headline-xl text-on-surface tracking-tight">
            The Gastronomic{" "}
            <span className="italic font-light text-secondary">Triptych</span>
          </h2>
        </div>
        <p className="font-body-md text-body-sm sm:text-body-md text-on-surface-variant max-w-md leading-relaxed md:text-right">
          Each creation represents a dialogue between North Indian heritage
          gastronomy and classical French textural architecture.
        </p>
      </div>

      <div className="space-y-8">
        {/* ───────── Master showcase ───────── */}
        <article className="group relative bg-surface border border-surface-container hover:border-secondary/50 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
          <div
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent z-10"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image */}
            <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden bg-primary">
              {heroDish.image && (
                <Image
                  src={heroDish.image}
                  alt={heroDish.imageAlt || heroDish.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center saturate-[0.98] contrast-[1.02] transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-primary/25 pointer-events-none"
                aria-hidden="true"
              />

              <div className="absolute top-5 left-5 luxury-glass-dark text-on-primary font-label-caps text-[10px] sm:text-label-caps uppercase tracking-[0.22em] px-3.5 py-1.5 shadow-md border border-secondary/40 flex items-center gap-2">
                <span className="text-secondary-fixed-dim">◊</span>
                <span>{heroDish.sequenceTag}</span>
              </div>

              <div className="absolute bottom-5 left-5 sm:left-auto sm:right-5 luxury-glass px-3.5 py-1.5 text-secondary font-label-caps text-[10px] sm:text-label-caps tracking-[0.2em] font-semibold shadow-md border border-secondary/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>24K VARANASI FEUILLE D&apos;OR</span>
              </div>
            </div>

            {/* Narrative */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-surface-container pb-5">
                  <div className="space-y-1.5">
                    <span className="font-label-caps text-[10px] text-secondary uppercase tracking-[0.25em] font-semibold block">
                      Centerpiece Terrine
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-[34px] text-on-surface leading-tight">
                      {heroDish.name}
                    </h3>
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl text-secondary shrink-0 pt-1">
                    {heroDish.indicativePrice}
                  </div>
                </div>

                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {heroDish.description}
                </p>

                <div className="pt-1">
                  <span className="font-label-caps text-[10px] text-outline uppercase tracking-widest block mb-2.5 font-medium">
                    Terroir Essences
                  </span>
                  <ul className="flex flex-wrap gap-2" aria-label="Ingredients">
                    {heroDish.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="px-3 py-1 bg-surface-container-low text-on-surface-variant font-label-sm text-[11px] tracking-wider uppercase border border-surface-container hover:border-secondary/40 hover:text-secondary transition-colors"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-surface-container space-y-3">
                {heroDish.pairing && (
                  <div className="flex items-center gap-2 text-secondary font-label-caps text-[11px] tracking-wider uppercase font-medium">
                    <Wine className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{heroDish.pairing}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 flex-wrap">
                  {heroDish.dietary?.map((diet) => (
                    <span
                      key={diet}
                      className="px-2 py-0.5 bg-surface-container text-[10px] font-label-caps uppercase tracking-wider text-outline"
                    >
                      {diet}
                    </span>
                  ))}
                  <span className="text-[11px] text-outline font-label-caps tracking-[0.18em] uppercase ml-auto">
                    Sequence 01 of 11
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* ───────── Companion pair ───────── */}
        {companions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {companions.map((c) => (
              <CompanionCard
                key={c.dish.name}
                dish={c.dish}
                eyebrow={c.eyebrow}
                PairingIcon={c.PairingIcon}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer link */}
      <div className="mt-14 text-center">
        <Link
          href="/menu"
          className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-on-primary border border-primary font-label-caps text-label-caps uppercase tracking-[0.25em] shadow-sm transition-all duration-300 hover:bg-surface-variant hover:text-on-surface hover:border-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <span className="text-secondary font-serif text-sm">◊</span>
          <span>Explore Complete 11-Sequence Folio</span>
          <ArrowRight className="w-3.5 h-3.5 text-secondary transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}