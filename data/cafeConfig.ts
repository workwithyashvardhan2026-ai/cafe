export type DietaryTag = "veg" | "non-veg";

export type MenuCategory =
  | "Specialty Coffee"
  | "Jaipur Fusion Bites"
  | "Desserts";

export type VibeHighlightIcon = "sun" | "landmark" | "coffee";

export interface HeroConfig {
  eyebrow: string;
  headline: string;
  subheadline: string;
  /** Optional: set to e.g. "/images/hero-courtyard.jpg" inside public/ */
  backgroundImageUrl?: string;
  backgroundImageAlt: string;
}

export interface VibeHighlight {
  title: string;
  description: string;
  icon: VibeHighlightIcon;
}

export interface AboutConfig {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  highlights: VibeHighlight[];
  featureImage: {
    /** Optional: set to e.g. "/images/about-courtyard.jpg" inside public/ */
    src?: string;
    alt: string;
    caption: string;
  };
}

export interface OpeningHoursEntry {
  days: string;
  hours: string;
  note?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceInr: number;
  dietary: DietaryTag;
  isSignature?: boolean;
  tags?: string[];
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  source: string;
  quote: string;
  favoriteItem?: string;
}

export interface InstagramGalleryItem {
  id: string;
  /** Replace with a local path under public/images/gallery/ or an external image URL */
  imageUrl: string;
  alt: string;
  caption: string;
  postUrl: string;
}

export interface CafeConfig {
  /** Core Brand Identity — update these fields first when cloning for a new cafe */
  brand: {
    name: string;
    tagline: string;
    shortDescription: string;
    establishedYear: number;
    currencySymbol: "₹";
  };
  /** Physical Location & Map Links */
  location: {
    neighborhood: string;
    city: string;
    state: string;
    postalCode: string;
    addressLine: string;
    landmark: string;
    parkingInfo: string;
    googleMapsUrl: string;
    /** Replace with your exact Google Maps Share -> Embed iframe src URL */
    googleMapsEmbedUrl: string;
  };
  /** Direct Contact & Messaging */
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappUrl: string;
    email: string;
  };
  /** Operating Schedule */
  openingHours: {
    summary: string;
    schedule: OpeningHoursEntry[];
  };
  /** Social Profiles */
  social: {
    instagramHandle: string;
    instagramUrl: string;
  };
  /** Hero Section Copy & Media */
  hero: HeroConfig;
  /** About Section Copy, Vibe Highlights & Feature Image */
  about: AboutConfig;
  /** Categorized Menu */
  menuCategories: readonly MenuCategory[];
  menu: MenuItem[];
  /** Social Proof */
  reviews: CustomerReview[];
  /** Instagram Grid Placeholders */
  instagramGallery: InstagramGalleryItem[];
}

export const cafeConfig: CafeConfig = {
  brand: {
    name: "The Terracotta Brew",
    tagline: "Single-origin coffee & Jaipur-inspired plates in the heart of C-Scheme.",
    shortDescription:
      "A sun-washed courtyard cafe in C-Scheme pairing small-batch Indian specialty coffee with playful Rajasthani fusion bites and artisanal desserts.",
    establishedYear: 2024,
    currencySymbol: "₹",
  },

  location: {
    neighborhood: "C-Scheme",
    city: "Jaipur",
    state: "Rajasthan",
    postalCode: "302001",
    addressLine: "Plot 14, Sardar Patel Marg, C-Scheme, Jaipur, Rajasthan 302001",
    landmark: "Near Ahinsa Circle, C-Scheme",
    parkingInfo:
      "Complimentary valet & dedicated roadside parking for 2-wheelers and cars along Sardar Patel Marg.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Ahinsa+Circle+C-Scheme+Jaipur+Rajasthan+302001",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Ahinsa+Circle,+C-Scheme,+Jaipur,+Rajasthan+302001&output=embed",
  },

  contact: {
    phoneDisplay: "+91 80800 92321",
    phoneHref: "tel:+918080092321",
    whatsappNumber: "918080092321",
    whatsappUrl:
      "https://wa.me/918080092321?text=Hi%20The%20Terracotta%20Brew%2C%20I%27d%20like%20to%20inquire%20about%20a%20table.",
    email: "hello@terracottabrew.in",
  },

  openingHours: {
    summary: "Open daily · 8:00 AM – 11:00 PM",
    schedule: [
      {
        days: "Monday – Thursday",
        hours: "8:00 AM – 10:30 PM",
      },
      {
        days: "Friday – Sunday",
        hours: "8:00 AM – 11:30 PM",
        note: "Courtyard acoustic evenings from 7:00 PM on weekends",
      },
    ],
  },

  social: {
    instagramHandle: "@theterracottabrew.jpr",
    instagramUrl: "https://instagram.com/theterracottabrew.jpr",
  },

  hero: {
    eyebrow: "C-Scheme, Jaipur · Specialty Coffee & Kitchen",
    headline: "Slow-brewed mornings in a sunlit Jaipur courtyard.",
    subheadline:
      "Single-origin Indian espresso, flaky Rajasthani fusion bakes, and calm terracotta corners near Ahinsa Circle.",
    backgroundImageUrl: undefined,
    backgroundImageAlt:
      "Sunlit sandstone courtyard seating at The Terracotta Brew in C-Scheme, Jaipur",
  },

  about: {
    eyebrow: "Our Vibe",
    heading: "Where Pink City heritage meets third-wave coffee craft.",
    paragraphs: [
      "Tucked off Sardar Patel Marg, our converted C-Scheme bungalow pairs lime-washed Jaipur arches and hand-kilned terracotta tiles with relaxed, unhurried hospitality.",
      "From morning Chikmagalur pour-overs under neem shade to golden-hour rooftop plates infused with Pushkar rose, jaggery, and Mathania spice, every corner is built to linger.",
    ],
    highlights: [
      {
        title: "Courtyard & Rooftop Seating",
        description:
          "Breezy cane-shaded tables downstairs and open-air terrace seating for Jaipur sunsets.",
        icon: "sun",
      },
      {
        title: "Jaipur Heritage Architecture",
        description:
          "Earthy sandstone arches, jali-inspired light, and warm teakwood crafted by local artisans.",
        icon: "landmark",
      },
      {
        title: "Small-Batch Specialty Brews",
        description:
          "Single-estate Indian Arabica roasted weekly and brewed as V60s, cold brew tonics, and spiced lattes.",
        icon: "coffee",
      },
    ],
    featureImage: {
      src: undefined,
      alt: "Terracotta archway, cane chairs, and sunlit coffee tables at The Terracotta Brew",
      caption: "Shaded courtyard & upper terrace · Open daily from 8:00 AM",
    },
  },

  menuCategories: [
    "Specialty Coffee",
    "Jaipur Fusion Bites",
    "Desserts",
  ] as const,

  menu: [
    // --- Specialty Coffee ---
    {
      id: "jaipur-rose-cardamom-latte",
      name: "Jaipur Rose & Cardamom Latte",
      category: "Specialty Coffee",
      description:
        "Double espresso pulled over velvety steamed milk infused with Pushkar damask rose water and crushed green cardamom.",
      priceInr: 260,
      dietary: "veg",
      isSignature: true,
      tags: ["Hot / Iced", "House Favorite"],
    },
    {
      id: "chikmagalur-pour-over",
      name: "Chikmagalur Single-Estate Pour Over",
      category: "Specialty Coffee",
      description:
        "Light-medium washed Arabica brewed to order on a V60 with bright notes of toasted almond, cacao nib, and mandarin.",
      priceInr: 240,
      dietary: "veg",
      tags: ["Single Origin", "Black"],
    },
    {
      id: "jaggery-cinnamon-cortado",
      name: "Gur & Cinnamon Cortado",
      category: "Specialty Coffee",
      description:
        "Equal parts ristretto and micro-foam gently sweetened with organic Rajasthani jaggery syrup and Ceylon cinnamon.",
      priceInr: 220,
      dietary: "veg",
      tags: ["Hot"],
    },
    {
      id: "iced-gondhoraj-cold-brew-tonic",
      name: "Gondhoraj Cold Brew Tonic",
      category: "Specialty Coffee",
      description:
        "18-hour slow-steeped cold brew layered over artisanal botanical tonic water and fresh aromatic lime zest.",
      priceInr: 250,
      dietary: "veg",
      isSignature: true,
      tags: ["Iced", "Refreshing"],
    },
    {
      id: "filter-kaapi-affogato",
      name: "Filter Kaapi Affogato",
      category: "Specialty Coffee",
      description:
        "House-churned Madagascar vanilla bean gelato drowned in a bold, aromatic South Indian decoction shot.",
      priceInr: 280,
      dietary: "veg",
      tags: ["Cold / Sweet"],
    },

    // --- Jaipur Fusion Bites ---
    {
      id: "pyaz-kachori-croissant",
      name: "Pyaz Kachori Croissant",
      category: "Jaipur Fusion Bites",
      description:
        "Flaky French butter croissant stuffed with spiced caramelized Jodhpur onions, fennel, and tangy tamarind-date glaze.",
      priceInr: 240,
      dietary: "veg",
      isSignature: true,
      tags: ["All-Day", "Jaipur Special"],
    },
    {
      id: "tandoori-paneer-brioche",
      name: "Tandoori Paneer & Mint Brioche Toastie",
      category: "Jaipur Fusion Bites",
      description:
        "Charred cottage cheese, pickled red onions, aged cheddar, and coriander-mint pesto grilled on house-baked brioche.",
      priceInr: 310,
      dietary: "veg",
      tags: ["Warm Sandwich"],
    },
    {
      id: "laal-maas-focaccia",
      name: "Laal Maas Pulled Lamb Focaccia",
      category: "Jaipur Fusion Bites",
      description:
        "Slow-braised Mathania chili lamb tucked into rosemary sea-salt focaccia with garlic labneh and crispy shallots.",
      priceInr: 390,
      dietary: "non-veg",
      isSignature: true,
      tags: ["Chef's Pick", "Spicy"],
    },
    {
      id: "ker-sangri-ricotta-tartine",
      name: "Ker Sangri & Whipped Ricotta Tartine",
      category: "Jaipur Fusion Bites",
      description:
        "Country sourdough topped with lemon-herb whipped ricotta, tempered desert ker sangri, and toasted sesame seeds.",
      priceInr: 290,
      dietary: "veg",
      tags: ["Sourdough"],
    },
    {
      id: "smoked-chicken-tikka-croissant",
      name: "Smoked Chicken Tikka Croissant",
      category: "Jaipur Fusion Bites",
      description:
        "Tender charcoal-roasted chicken folded in mild yogurt masala, crisp baby spinach, and pickled jalapenos.",
      priceInr: 360,
      dietary: "non-veg",
      tags: ["Savory Bake"],
    },

    // --- Desserts ---
    {
      id: "ghevar-tiramisu",
      name: "Ghevar Tiramisu",
      category: "Desserts",
      description:
        "Espresso-kissed savoiardi layered with saffron mascarpone cream and topped with crisp, caramelized honeycomb ghevar shards.",
      priceInr: 340,
      dietary: "veg",
      isSignature: true,
      tags: ["Eggless", "Jaipur Special"],
    },
    {
      id: "saffron-pistachio-tres-leches",
      name: "Kesar Pista Tres Leches",
      category: "Desserts",
      description:
        "Featherlight sponge soaked in Kashmiri saffron three-milk reduction, finished with whipped chantilly and roasted Iranian pistachios.",
      priceInr: 320,
      dietary: "veg",
      tags: ["Eggless"],
    },
    {
      id: "dark-chocolate-sea-salt-tart",
      name: "70% Dark Chocolate & Sambhar Salt Tart",
      category: "Desserts",
      description:
        "Silky Belgian dark chocolate ganache baked in a rich butter-egg almond crust with flaky Rajasthan Sambhar sea salt.",
      priceInr: 290,
      dietary: "non-veg",
      tags: ["Contains Egg"],
    },
    {
      id: "cardamom-brioche-pudding",
      name: "Warm Cardamom Brioche Pudding",
      category: "Desserts",
      description:
        "Caramelized brioche baked in vanilla bean custard with toasted almonds, served warm with a scoop of salted caramel gelato.",
      priceInr: 300,
      dietary: "non-veg",
      tags: ["Contains Egg", "Served Warm"],
    },
  ],

  reviews: [
    {
      id: "review-1",
      author: "Ananya Rathore",
      rating: 5,
      date: "November 2026",
      source: "Google Reviews",
      quote:
        "Hands down my favorite morning spot in C-Scheme. The terracotta courtyard feels peaceful even on busy mornings, and the Rose & Cardamom Latte is balanced without being overly sweet.",
      favoriteItem: "Jaipur Rose & Cardamom Latte",
    },
    {
      id: "review-2",
      author: "Kabir Malhotra",
      rating: 5,
      date: "October 2026",
      source: "Google Reviews",
      quote:
        "Whoever thought of turning a Pyaz Kachori into a buttery croissant deserves an award. Paired with a V60 pour over, it is the best quick breakfast near Ahinsa Circle.",
      favoriteItem: "Pyaz Kachori Croissant",
    },
    {
      id: "review-3",
      author: "Meera Singhania",
      rating: 5,
      date: "October 2026",
      source: "Zomato",
      quote:
        "Came for coffee and stayed two hours working from the shaded patio. Fast Wi-Fi, genuinely attentive baristas, and the Ghevar Tiramisu is unforgettable.",
      favoriteItem: "Ghevar Tiramisu",
    },
    {
      id: "review-4",
      author: "Rohan Verma",
      rating: 4,
      date: "September 2026",
      source: "Google Reviews",
      quote:
        "The Laal Maas Focaccia packs real Mathania heat while still letting the rosemary bread shine. Gets lively on weekend evenings, so reserve a courtyard table.",
      favoriteItem: "Laal Maas Pulled Lamb Focaccia",
    },
    {
      id: "review-5",
      author: "Elena & Dev Patel",
      rating: 5,
      date: "September 2026",
      source: "Tripadvisor",
      quote:
        "Visited Jaipur for four days and ended up here twice. Warm sandstone aesthetic, great cold brew tonic for the afternoon heat, and thoughtfully curated music.",
      favoriteItem: "Gondhoraj Cold Brew Tonic",
    },
  ],

  instagramGallery: [
    {
      id: "ig-1",
      imageUrl: "/images/gallery/placeholder-courtyard-latte.jpg",
      alt: "Rose and cardamom latte served on a terracotta saucer in sunlit Jaipur courtyard",
      caption: "Morning light & rose cardamom pours in C-Scheme.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
    {
      id: "ig-2",
      imageUrl: "/images/gallery/placeholder-kachori-croissant.jpg",
      alt: "Flaky golden Pyaz Kachori Croissant halved on a ceramic plate",
      caption: "Old City flavors folded into 27 layers of French butter.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
    {
      id: "ig-3",
      imageUrl: "/images/gallery/placeholder-v60-brewbar.jpg",
      alt: "Barista pouring hot water over freshly ground Chikmagalur coffee in a V60 dripper",
      caption: "Slow V60 mornings with washed Arabica from Chikmagalur.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
    {
      id: "ig-4",
      imageUrl: "/images/gallery/placeholder-ghevar-tiramisu.jpg",
      alt: "Ghevar Tiramisu topped with honeycomb ghevar shards and pistachio dust",
      caption: "Jaipur's favorite festive crisp meets classic mascarpone.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
    {
      id: "ig-5",
      imageUrl: "/images/gallery/placeholder-sandstone-patio.jpg",
      alt: "Warm terracotta archway and cane seating inside the C-Scheme cafe patio",
      caption: "Your quiet corner off Sardar Patel Marg.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
    {
      id: "ig-6",
      imageUrl: "/images/gallery/placeholder-cold-brew-tonic.jpg",
      alt: "Iced cold brew coffee tonic garnished with fresh lime wheel in a tall glass",
      caption: "Afternoon heat calls for Gondhoraj Cold Brew Tonic.",
      postUrl: "https://instagram.com/theterracottabrew.jpr",
    },
  ],
};
