/**
 * HOUSE OF CRAVE - Centralized Restaurant Configuration
 * 
 * IMPORTANT OWNER/DEVELOPER NOTE:
 * All verified business details, licenses, phone numbers, and operational hours
 * should be updated here. Placeholders are clearly marked with [PENDING_OWNER_VERIFICATION].
 * Fictional awards and unverified Michelin/Relais claims have been removed
 * or replaced with authentic sanctuary philosophy.
 */

export interface RestaurantConfig {
  name: string;
  legalEntity: string;
  tagline: string;
  subheading: string;
  establishedYear: string;
  statusTag: string;
  isVerified: boolean;
  coordinates: {
    latitude: number;
    longitude: number;
    label: string;
    dms: string;
  };
  contact: {
    phone: string;
    phoneRaw: string;
    isPhoneVerified: boolean;
    whatsapp: string;
    whatsappUrl: string;
    isWhatsappVerified: boolean;
    email: string;
    conciergeDesk: string;
    googleMapsEmbedUrl?: string;
    googleMapsLink: string;
  };
  address: {
    street: string;
    quarter: string;
    landmark: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
  };
  hours: {
    summary: string;
    sunsetService: string;
    nocturneService: string;
    serviceDuration: string;
    operatingDays: string;
    closedDays: string;
  };
  pricing: {
    curatedDegustationName: string;
    sequencesCount: string;
    indicativePricePerGuest: string;
    currency: string;
    pricingDisclaimer: string;
  };
  philosophy: {
    eyebrow: string;
    quote: string;
    attributionTitle: string;
    attributionRole: string;
    isChefAttributionPlaceholder: boolean;
    indices: Array<{
      tag: string;
      number: string;
      title: string;
      description: string;
    }>;
  };
  arrivalProtocol: {
    title: string;
    description: string;
    steps: Array<{
      step: string;
      detail: string;
    }>;
  };
  policies: {
    advanceBookingWindow: string;
    childrenPolicy: string;
    dressCode: string;
    cancellationPolicy: string;
  };
  seo: {
    siteName: string;
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    canonicalUrl: string;
    keywords: string[];
  };
}

export const restaurantConfig: RestaurantConfig = {
  name: "HOUSE OF CRAVE",
  legalEntity: "House of Crave Sanctuary LLP",
  tagline: "Sanctuary of Riverine Gastronomie",
  subheading: "Kashi · Varanasi",
  establishedYear: "MMXXIV",
  statusTag: "SANCTUARY SALON OPEN · SEASONAL DEGUSTATION",
  isVerified: false, // Set to true once the restaurant owner verifies GST/FSSAI/Contact details

  coordinates: {
    latitude: 25.3047,
    longitude: 83.0118,
    label: "AHILYABAI & ASSI GHAT RIVERINE WAYPOINT",
    dms: "25.3047° N, 83.0118° E",
  },

  contact: {
    // [PENDING_OWNER_VERIFICATION]: Replace with owner's official business phone number
    phone: "+91 542 240 8890",
    phoneRaw: "+915422408890",
    isPhoneVerified: false,
    
    // [PENDING_OWNER_VERIFICATION]: Replace with official WhatsApp Business number
    whatsapp: "+91 542 240 8890",
    whatsappUrl: "https://wa.me/915422408890?text=Greetings%20House%20of%20Crave.%20I%20would%20like%20to%20inquire%20about%20a%20table%20reservation.",
    isWhatsappVerified: false,

    email: "concierge@houseofcrave.in",
    conciergeDesk: "Ahilyabai Water-Gate Reception",
    googleMapsLink: "https://maps.google.com/?q=25.3047,83.0118",
  },

  address: {
    street: "Ahilyabai Ghat Pavilions",
    quarter: "Heritage Old City Quarter",
    landmark: "Above Ahilyabai Stone Steps, South Ghats",
    city: "Varanasi",
    state: "Uttar Pradesh",
    postalCode: "221001",
    country: "India",
    fullFormatted: "Ahilyabai Ghat Pavilions, Old City, Varanasi 221001, Uttar Pradesh, India",
  },

  hours: {
    summary: "Sunset through Midnight (18:00 – 00:00)",
    sunsetService: "18:00 · Sunset Aarti Service",
    nocturneService: "21:00 · Nocturne River Service",
    serviceDuration: "Approximately 3-hour culinary sequence",
    operatingDays: "Wednesday through Monday",
    closedDays: "Tuesdays for sanctuary reverence",
  },

  pricing: {
    curatedDegustationName: "Curated Riverine Degustation",
    sequencesCount: "11 Sequences",
    indicativePricePerGuest: "₹14,500",
    currency: "INR",
    pricingDisclaimer: "Indicative degustation price per guest, exclusive of cellar beverage pairings and applicable statutory taxes. Final seasonal menu pricing provided upon booking allocation.",
  },

  philosophy: {
    eyebrow: "The Philosophy of Stillness",
    quote: "“We do not invent flavors in Kashi; we excavate them. Here, spices age within damp stone cellars, and the smoke of sandalwood and wild vetiver becomes our quietest seasoning.”",
    // [PENDING_OWNER_VERIFICATION]: Replaced fictional chef name with atelier culinary collective attribution
    attributionTitle: "The Culinary Atelier & Masters of Fire",
    attributionRole: "Atelier des Rives · House of Crave",
    isChefAttributionPlaceholder: true,
    indices: [
      {
        tag: "Index I",
        number: "03",
        title: "Sommelier Golden Cellars",
        description: "Biodynamic Old World vintages and botanical elixirs curated to pair with hyper-spiced reduction glazes and clay pot fermentations.",
      },
      {
        tag: "Index II",
        number: "14",
        title: "Purvanchal Micro-Terroirs",
        description: "Heirloom whole mustard, Jaunpur saffron, wild betel foliage, and alluvial black wheat sourced within 60 miles of the holy bend.",
      },
      {
        tag: "Index III",
        number: "18:42",
        title: "Ganga Aarti Horizon Timing",
        description: "The fifth sequence is deliberately scheduled as the river bells toll across the Ahilyabai stone balconies at twilight.",
      },
    ],
  },

  arrivalProtocol: {
    title: "The River Entrance Protocol",
    description: "Motor vehicles are barred from the holy labyrinth of old Kashi. Guests are received at our private Rajghat Marina or Assi Jetty, boarded onto handcrafted electric river barges, and conveyed silently across the twilight water directly into our illuminated water-gate stairs.",
    steps: [
      {
        step: "01",
        detail: "Arrival at Private Rajghat Mooring 45 minutes before service allocation.",
      },
      {
        step: "02",
        detail: "Silent solar-electric cruise along the ancient stone ghats past Manikarnika and Dashashwamedh.",
      },
      {
        step: "03",
        detail: "Reception at Ahilyabai Water-Gate with warm vetiver water and temple jasmine garland welcoming.",
      },
    ],
  },

  policies: {
    advanceBookingWindow: "Admissions are released strictly 30 solar days in advance.",
    childrenPolicy: "To maintain contemplative acoustic stillness, children under the age of twelve are kindly not accommodated.",
    dressCode: "Refined sartorial or elegant heritage festive attire. Footwear suitable for ancient stone loggias.",
    cancellationPolicy: "Private salon allocations require 48 hours prior notice for refund or date transference.",
  },

  seo: {
    siteName: "House of Crave Varanasi",
    defaultTitle: "House of Crave | Sanctuary of Riverine Gastronomie · Varanasi",
    titleTemplate: "%s | House of Crave",
    description: "An architectural fine dining atelier on the sacred ghats of Varanasi. Experiential degustation honoring local riverine terroir, Vedic botanical essences, and Parisian culinary rigor.",
    canonicalUrl: "https://houseofcrave.vercel.app",
    keywords: [
      "House of Crave",
      "Varanasi fine dining",
      "Luxury restaurant Varanasi",
      "Ganga Aarti dining",
      "Ahilyabai Ghat restaurant",
      "Indian degustation menu",
      "Haute gastronomie Kashi",
      "Private dining haveli Varanasi",
    ],
  },
};
