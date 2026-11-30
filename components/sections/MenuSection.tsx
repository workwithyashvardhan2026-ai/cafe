"use client";

import { useState } from "react";
import { cafeConfig, type MenuCategory } from "@/data/cafeConfig";

type CategoryFilter = MenuCategory | "All";

const CATEGORY_TABS: readonly { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "All" },
  { label: "Coffee", value: "Specialty Coffee" },
  { label: "Bites", value: "Jaipur Fusion Bites" },
  { label: "Desserts", value: "Desserts" },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [vegOnly, setVegOnly] = useState(false);

  const { menu, brand } = cafeConfig;

  const filteredItems = menu.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesDiet = !vegOnly || item.dietary === "veg";
    return matchesCategory && matchesDiet;
  });

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 border-t border-border bg-sand/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
            The Menu
          </p>
          <h2
            id="menu-heading"
            className="font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            Crafted for slow mornings &amp; golden-hour plates.
          </h2>
          <p className="text-sm leading-relaxed text-cocoa sm:text-base">
            Small-batch Indian coffee alongside freshly baked Rajasthani fusion
            bites and house desserts.
          </p>
        </div>

        {/* Category Filter Tabs & Veg Only Toggle */}
        <div className="mt-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    isActive
                      ? "bg-terracotta text-cream"
                      : "border border-border bg-cream text-cocoa hover:border-terracotta/40 hover:text-espresso"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={vegOnly}
            onClick={() => setVegOnly((prev) => !prev)}
            className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
              vegOnly
                ? "border-emerald-700/40 bg-emerald-50 text-emerald-900"
                : "border-border bg-cream text-cocoa hover:text-espresso"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                vegOnly ? "bg-emerald-600" : "bg-emerald-600/70"
              }`}
            />
            <span>Veg Only</span>
            <span
              aria-hidden="true"
              className={`ml-1 inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                vegOnly ? "bg-emerald-600" : "bg-linen"
              }`}
            >
              <span
                className={`h-3 w-3 rounded-full bg-white shadow-xs transition-transform ${
                  vegOnly ? "translate-x-3" : "translate-x-0"
                }`}
              />
            </span>
          </button>
        </div>

        {/* 2-Column Menu List */}
        {filteredItems.length > 0 ? (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
            {filteredItems.map((item) => {
              const isVeg = item.dietary === "veg";
              return (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-cream p-5 transition-colors hover:border-terracotta/35"
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span
                        title={isVeg ? "Vegetarian" : "Non-vegetarian"}
                        aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
                        className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                          isVeg ? "bg-emerald-600" : "bg-red-600"
                        }`}
                      />
                      <h3 className="font-display text-base font-medium text-espresso sm:text-lg">
                        {item.name}
                      </h3>
                    </div>

                    <span className="shrink-0 text-base font-semibold tabular-nums text-espresso">
                      {brand.currencySymbol}
                      {item.priceInr}
                    </span>
                  </div>

                  <p className="pl-5 text-sm leading-relaxed text-cocoa">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-8 rounded-2xl border border-border bg-cream p-8 text-center">
            <p className="text-sm text-cocoa">
              No items match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setVegOnly(false);
              }}
              className="mt-3 text-sm font-medium text-terracotta hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
