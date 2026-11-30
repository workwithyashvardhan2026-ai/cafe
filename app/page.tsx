import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { VisitAndBook } from "@/components/sections/VisitAndBook";
import { cafeConfig } from "@/data/cafeConfig";

const pageTitle = `${cafeConfig.brand.name} — Best Cafe in Jaipur | Specialty Coffee in ${cafeConfig.location.neighborhood}`;
const pageDescription = `Visit ${cafeConfig.brand.name}, the best cafe in Jaipur for single-origin specialty coffee, Rajasthani fusion bites, and shaded courtyard seating in ${cafeConfig.location.neighborhood} (${cafeConfig.location.landmark}).`;

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  keywords: [
    "Best Cafe in Jaipur",
    "Best Coffee Shop in Jaipur",
    `Cafe in ${cafeConfig.location.neighborhood} Jaipur`,
    "Specialty Coffee Jaipur",
    "Jaipur Courtyard Cafe",
    "Rajasthani Fusion Cafe",
    cafeConfig.brand.name,
  ],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_IN",
    siteName: cafeConfig.brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection />
        <VisitAndBook />
      </main>
      <Footer />
    </>
  );
}
