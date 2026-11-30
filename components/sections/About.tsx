import type { ComponentType } from "react";
import Image from "next/image";
import { Camera, Coffee, Landmark, Sun } from "lucide-react";
import { cafeConfig, type VibeHighlightIcon } from "@/data/cafeConfig";

const HIGHLIGHT_ICONS: Record<
  VibeHighlightIcon,
  ComponentType<{ className?: string }>
> = {
  sun: Sun,
  landmark: Landmark,
  coffee: Coffee,
};

export function About() {
  const { about, brand } = cafeConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left Column: Narrative & Vibe Highlights */}
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
              {about.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-4xl"
            >
              {about.heading}
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-cocoa">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <ul className="space-y-4 pt-2">
            {about.highlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-sand text-terracotta">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-espresso sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-cocoa">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Column: Feature Image Slot */}
        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-sand shadow-sm sm:aspect-[4/5]">
            {about.featureImage.src ? (
              <Image
                src={about.featureImage.src}
                alt={about.featureImage.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-sand via-cream to-linen/70 p-8 text-center">
                <div className="flex h-20 w-16 items-center justify-center rounded-t-full border border-terracotta/30 bg-cream/80 text-terracotta">
                  <Camera className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="max-w-xs space-y-1.5">
                  <p className="font-display text-lg font-medium text-espresso">
                    {brand.name}
                  </p>
                  <p className="text-xs leading-relaxed text-chai">
                    {about.featureImage.alt}
                  </p>
                </div>
              </div>
            )}
          </div>

          <p className="mt-3 text-center text-xs text-chai sm:text-right">
            {about.featureImage.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
