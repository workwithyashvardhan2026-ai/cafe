"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Car,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cafeConfig } from "@/data/cafeConfig";

function formatTime12Hour(timeValue: string): string {
  const [hoursStr, minutesStr] = timeValue.split(":");
  const hours = Number(hoursStr);
  if (Number.isNaN(hours) || !minutesStr) return timeValue;
  const period = hours >= 12 ? "PM" : "AM";
  const twelveHour = hours % 12 || 12;
  return `${twelveHour}:${minutesStr} ${period}`;
}

export function VisitAndBook() {
  const { brand, location, contact, openingHours } = cafeConfig;

  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [lastWhatsappHref, setLastWhatsappHref] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      `Hi ${brand.name}, I'd like to book a table:`,
      `• Name: ${name.trim()}`,
      `• Guests: ${guests}`,
      `• Date: ${date}`,
      `• Time: ${formatTime12Hour(time)}`,
    ].join("\n");

    const href = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setLastWhatsappHref(href);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="location"
      aria-labelledby="visit-book-heading"
      className="scroll-mt-20 border-t border-border bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
            Visit &amp; Book
          </p>
          <h2
            id="visit-book-heading"
            className="font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            Pull up a chair in {location.neighborhood}.
          </h2>
          <p className="text-sm leading-relaxed text-cocoa sm:text-base">
            Reserve a courtyard or rooftop table in seconds via WhatsApp, or
            drop in for coffee anytime during open hours.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Side: WhatsApp Table Reservation Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-2xl border border-border bg-sand/55 p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-espresso">
                  Book a Table
                </h3>
                <p className="mt-1 text-sm text-cocoa">
                  Confirmations are sent directly on WhatsApp.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="reservation-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="reservation-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-xl border border-border bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-chai focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="reservation-guests"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
                  >
                    Guests
                  </label>
                  <input
                    id="reservation-guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={20}
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-border bg-cream px-4 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="reservation-date"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
                  >
                    Date
                  </label>
                  <input
                    id="reservation-date"
                    name="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-border bg-cream px-4 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="reservation-time"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
                  >
                    Preferred Time
                  </label>
                  <input
                    id="reservation-time"
                    name="time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-border bg-cream px-4 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request Table on WhatsApp
              </button>

              {lastWhatsappHref && (
                <p className="text-center text-xs text-cocoa">
                  WhatsApp didn&apos;t open automatically?{" "}
                  <a
                    href={lastWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-terracotta underline"
                  >
                    Open pre-filled chat
                  </a>
                  .
                </p>
              )}
            </div>
          </form>

          {/* Right Side: Embedded Map Placeholder & Practical Details */}
          <div className="flex flex-col gap-5">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-border bg-sand sm:h-72">
              <iframe
                title={`${brand.name} Google Map`}
                src={location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-sand/40 p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium text-espresso">
                    {location.landmark}
                  </p>
                  <p className="text-cocoa">{location.addressLine}</p>
                  <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pt-0.5 text-xs font-semibold text-terracotta hover:underline"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Car
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-espresso">Parking &amp; Access</p>
                  <p className="text-cocoa">{location.parkingInfo}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-espresso transition-colors hover:text-terracotta"
                >
                  <Phone
                    className="h-4 w-4 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>{contact.phoneDisplay}</span>
                </a>

                <span className="inline-flex items-center gap-2 text-cocoa">
                  <Clock
                    className="h-4 w-4 text-terracotta"
                    aria-hidden="true"
                  />
                  <span>{openingHours.summary}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
