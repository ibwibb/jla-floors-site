import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "JLA Floors & Tile LLC | Premium Flooring Installation | Sheboygan, WI",
  description: "Luxury flooring contractor in Sheboygan, WI specializing in LVP, LVT, tile showers, backsplashes, and commercial flooring. Professional craftsmanship and dependable service. Call (920) 860-6250.",
  keywords: "flooring installation, LVP flooring, LVT flooring, tile showers, backsplashes, Sheboygan WI, flooring contractor, luxury vinyl plank, luxury vinyl tile, flooring near me, tile installer Sheboygan",
  authors: [{ name: "JLA Floors & Tile LLC" }],
  openGraph: {
    title: "JLA Floors & Tile LLC | Premium Flooring Installation",
    description: "Luxury flooring contractor in Sheboygan, WI. LVP, LVT, tile showers, backsplashes, and commercial flooring. Call (920) 860-6250.",
    type: "website",
    locale: "en_US",
    siteName: "JLA Floors & Tile LLC",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://jlafloorswi.com',
  },
};

// Local Business Structured Data for Google
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://jlafloorswi.com/#business",
  name: "JLA Floors & Tile LLC",
  description: "Premium flooring installation contractor specializing in LVP, LVT, tile showers, backsplashes, and commercial flooring in Sheboygan County and surrounding Wisconsin communities.",
  url: "https://jlafloorswi.com",
  telephone: "+1-920-860-6250",
  email: "jlafloorswi@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sheboygan",
    addressRegion: "WI",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.7508,
    longitude: -87.7145,
  },
  areaServed: [
    { "@type": "City", name: "Sheboygan", addressRegion: "WI" },
    { "@type": "City", name: "Sheboygan Falls", addressRegion: "WI" },
    { "@type": "City", name: "Kohler", addressRegion: "WI" },
    { "@type": "City", name: "Plymouth", addressRegion: "WI" },
    { "@type": "City", name: "Oostburg", addressRegion: "WI" },
    { "@type": "City", name: "Manitowoc", addressRegion: "WI" },
    { "@type": "City", name: "Port Washington", addressRegion: "WI" },
    { "@type": "City", name: "Appleton", addressRegion: "WI" },
    { "@type": "City", name: "Oshkosh", addressRegion: "WI" },
    { "@type": "City", name: "Green Bay", addressRegion: "WI" },
    { "@type": "City", name: "Milwaukee", addressRegion: "WI" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "12:00",
    },
  ],
  priceRange: "$$",
  paymentAccepted: "Cash, Check, Credit Card",
  currenciesAccepted: "USD",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Flooring Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Luxury Vinyl Plank (LVP) Installation",
          description: "Premium LVP installation with precision fitting and flawless seams.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Luxury Vinyl Tile (LVT) Installation",
          description: "High-end LVT solutions with superior resilience and easy maintenance.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tile Shower Installation",
          description: "Custom shower installations with waterproof systems and precision tile work.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Backsplash Installation",
          description: "Sophisticated tile backsplash designs for kitchens and bathrooms.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial Flooring",
          description: "Professional-grade flooring for businesses, retail spaces, and offices.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
