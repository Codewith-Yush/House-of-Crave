import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { restaurantConfig } from "@/data/restaurant";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bodoni",
  adjustFontFallback: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(restaurantConfig.seo.canonicalUrl),
  title: {
    default: restaurantConfig.seo.defaultTitle,
    template: restaurantConfig.seo.titleTemplate,
  },
  description: restaurantConfig.seo.description,
  keywords: restaurantConfig.seo.keywords,
  authors: [{ name: restaurantConfig.name }],
  creator: restaurantConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: restaurantConfig.seo.canonicalUrl,
    title: restaurantConfig.seo.defaultTitle,
    description: restaurantConfig.seo.description,
    siteName: restaurantConfig.seo.siteName,
    images: [
      {
        url: "/images/hero-terrace.jpg",
        width: 1200,
        height: 630,
        alt: "House of Crave Varanasi fine dining terrace overlooking the sacred Ganges",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: restaurantConfig.seo.defaultTitle,
    description: restaurantConfig.seo.description,
    images: ["/images/hero-terrace.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Schema.org Restaurant JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurantConfig.name,
    image: `${restaurantConfig.seo.canonicalUrl}/images/hero-terrace.jpg`,
    "@id": restaurantConfig.seo.canonicalUrl,
    url: restaurantConfig.seo.canonicalUrl,
    telephone: restaurantConfig.contact.phoneRaw,
    priceRange: "₹₹₹₹",
    servesCuisine: ["Modern Indian", "Haute Gastronomie", "Regional Purvanchal"],
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurantConfig.address.street,
      addressLocality: restaurantConfig.address.city,
      addressRegion: restaurantConfig.address.state,
      postalCode: restaurantConfig.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurantConfig.coordinates.latitude,
      longitude: restaurantConfig.coordinates.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
          "Monday",
        ],
        opens: "18:00",
        closes: "00:00",
      },
    ],
    acceptsReservations: "True",
  };

  return (
    <html lang="en" className={`${bodoni.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-24 md:pt-28 bg-surface">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
