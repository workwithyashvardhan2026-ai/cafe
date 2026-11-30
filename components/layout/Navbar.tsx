"use client";

import { useState } from "react";
import { Coffee, Menu, X } from "lucide-react";
import { cafeConfig } from "@/data/cafeConfig";
import { NAV_LINKS } from "./navLinks";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/95 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-3.5 sm:px-6 md:grid-cols-[1fr_auto_1fr]"
      >
        {/* Left: Logo & Brand Name */}
        <a
          href="#"
          onClick={closeMenu}
          className="inline-flex min-w-0 w-fit max-w-full items-center gap-2.5 text-espresso transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta text-cream">
            <Coffee className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="truncate font-display text-base font-semibold tracking-tight sm:text-xl">
            {cafeConfig.brand.name}
          </span>
        </a>

        {/* Center: Desktop Smooth-Scroll Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-cocoa transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-3">
          <a
            href={cafeConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex"
          >
            Reserve / Order
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-espresso transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border bg-cream px-4 py-5 sm:px-6 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-espresso transition-colors hover:bg-sand hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={cafeConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-terracotta-dark"
          >
            Reserve / Order
          </a>
        </div>
      )}
    </header>
  );
}
