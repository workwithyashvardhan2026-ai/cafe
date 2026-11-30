import type { ComponentType } from "react";
import {
  ArrowUpRight,
  Clock,
  Coffee,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cafeConfig } from "@/data/cafeConfig";
import { NAV_LINKS } from "./navLinks";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface SocialLinkItem {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  external: boolean;
}

export function Footer() {
  const { brand, location, contact, openingHours, social } = cafeConfig;

  const socialLinks: SocialLinkItem[] = [
    {
      label: `Instagram (${social.instagramHandle})`,
      href: social.instagramUrl,
      icon: InstagramIcon,
      external: true,
    },
    {
      label: "WhatsApp",
      href: contact.whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      label: `Call ${contact.phoneDisplay}`,
      href: contact.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: `Email ${contact.email}`,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-border bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand & Social Icons */}
        <div className="space-y-4">
          <a href="#" className="inline-flex items-center gap-2.5 text-cream">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-cream">
              <Coffee className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              {brand.name}
            </span>
          </a>

          <p className="text-sm leading-relaxed text-cream/75">
            {brand.tagline}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            {socialLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Address */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-cream">
            Visit Us
          </h2>
          <div className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/80">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-light"
              aria-hidden="true"
            />
            <div>
              <p>{location.addressLine}</p>
              <p className="text-cream/60">{location.landmark}</p>
            </div>
          </div>
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-terracotta-light transition-colors hover:text-cream"
          >
            Open in Google Maps
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Opening Hours */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-cream">
            Opening Hours
          </h2>
          <ul className="space-y-2.5 text-sm text-cream/80">
            {openingHours.schedule.map((entry) => (
              <li key={entry.days} className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-light"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-cream">{entry.days}</p>
                  <p>{entry.hours}</p>
                  {entry.note && (
                    <p className="text-xs text-cream/60">{entry.note}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-cream">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-cream/80 transition-colors hover:text-terracotta-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta-light transition-colors hover:text-cream"
              >
                Reserve / Order
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-cream/60 sm:flex-row sm:px-6">
          <p>
            &copy; {brand.establishedYear} {brand.name}. All rights reserved.
          </p>
          <p>
            {location.neighborhood}, {location.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
