import Image from "next/image";
import { ArrowRight, CalendarCheck, MapPin } from "lucide-react";
import { cafeConfig } from "@/data/cafeConfig";

export function Hero() {
  const { brand, hero, location, openingHours, contact } = cafeConfig;

  return (
    <section
      aria-label={`${brand.name} hero`}
      className="relative w-full overflow-hidden bg-espresso text-cream"
    >
      {/* Optional Full-Bleed Background Image */}
      {hero.backgroundImageUrl && (
        <Image
          src={hero.backgroundImageUrl}
          alt={hero.backgroundImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

      {/* Warm Terracotta & Espresso Atmospheric Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-espresso/95 via-[#3D2317]/88 to-terracotta-dark/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-terracotta/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-marigold/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-28 lg:py-36">
        <div className="max-w-3xl space-y-6">
          {/* Location & Hours Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-cream/20 bg-cream/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-cream/90 backdrop-blur-sm sm:rounded-full sm:px-4 sm:text-sm">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-terracotta-light"
              aria-hidden="true"
            />
            <span>
              {location.neighborhood}, {location.city}
            </span>
            <span aria-hidden="true" className="text-cream/40">
              ·
            </span>
            <span className="text-cream/75">{openingHours.summary}</span>
          </div>

          {/* Bold Headline */}
          <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            {hero.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            >
              View Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 bg-cream/10 px-7 py-3.5 text-sm font-medium text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book a Table
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
