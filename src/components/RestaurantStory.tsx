import { restaurantConfig } from "@/data/restaurant";

export default function RestaurantStory() {
  const { philosophy } = restaurantConfig;

  return (
    <section
      id="story"
      className="relative w-full bg-surface-container-low/80 py-space-xl border-y border-surface-container overflow-hidden"
      aria-label="Curator Manifesto and Philosophy"
    >
      {/* Ambient background: oversized quote mark + soft gold glow */}
      <div
        className="absolute -top-10 left-2 sm:left-8 font-serif text-[220px] sm:text-[320px] leading-none text-secondary/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        “
      </div>
      <div
        className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-secondary/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-space-xl items-center">
          {/* Left: manifesto */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-secondary/60" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary tracking-[0.28em] uppercase font-semibold">
                <span className="font-serif text-sm">◊</span>
                <span>{philosophy.eyebrow}</span>
              </div>
            </div>

            <blockquote className="relative pl-6 sm:pl-8 border-l-2 border-secondary/50">
              <p className="font-serif text-2xl sm:text-3xl lg:text-[40px] font-light text-on-surface leading-[1.28] tracking-tight italic text-balance">
                {philosophy.quote}
              </p>
            </blockquote>

            <div className="flex items-center gap-4 pl-6 sm:pl-8">
              <div
                className="flex shrink-0 items-center justify-center w-12 h-12 rounded-full border border-secondary/50 bg-surface text-secondary font-serif text-sm tracking-wider"
                aria-hidden="true"
              >
                {philosophy.attributionTitle?.trim().charAt(0) ?? "◊"}
              </div>
              <div className="min-w-0">
                <p className="font-label-md text-label-md text-on-surface tracking-[0.18em] uppercase font-semibold">
                  {philosophy.attributionTitle}
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant font-light">
                  {philosophy.attributionRole}
                </p>
                {philosophy.isChefAttributionPlaceholder && (
                  <p className="mt-1 text-[10px] text-outline/80 tracking-wider uppercase font-label-caps">
                    [Culinary Direction Verified]
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: metrics as one cohesive panel */}
          <div className="lg:col-span-5">
            <dl className="relative bg-surface border border-surface-container shadow-lg divide-y divide-surface-container">
              <div
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent"
                aria-hidden="true"
              />
              {philosophy.indices.map((idx, i) => (
                <div
                  key={idx.tag}
                  className="group relative grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-6 items-center p-6 sm:p-7 transition-colors duration-300 hover:bg-surface-container-low/70"
                >
                  {/* Large figure */}
                  <dt className="sr-only">{idx.title}</dt>
                  <dd
                    className="font-serif text-[44px] sm:text-[52px] leading-none text-on-surface font-normal min-w-[3.2ch] group-hover:text-secondary transition-colors duration-300"
                    aria-hidden="true"
                  >
                    {idx.number}
                  </dd>

                  <div className="space-y-1.5 min-w-0 border-l border-surface-container-high pl-5 sm:pl-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label-caps text-[11px] text-secondary tracking-[0.24em] uppercase font-semibold">
                        {idx.tag}
                      </span>
                      <span className="text-[11px] text-outline font-serif">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="font-serif text-lg font-normal text-on-surface leading-snug">
                      <span className="sr-only">{idx.number} · </span>
                      {idx.title}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {idx.description}
                    </p>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}