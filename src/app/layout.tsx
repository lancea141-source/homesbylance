import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BuildBanner from "@/components/BuildBanner";
import MobileCallBar from "@/components/MobileCallBar";
import { BROKERAGE, GOOGLE_BUSINESS_URL, PHONE_E164, SERVICE_AREAS, SITE_URL, YOUTUBE_URL } from "@/lib/site";
import "./globals.css";

// v0.4 type system: Barlow Condensed (headlines, matches YouTube thumbnails)
// + Barlow (nav, body, buttons).
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // v0.7.7: Lance's own description (2026-12-15).
    // v0.7.6: statewide brand, Lehi-based (GPT proposal approved 2026-12-15).
    default: "Local with Lance | Lance Anderson, Utah Realtor\u00ae",
    template: "%s | Local with Lance",
  },
  description:
    "Buying, selling or investing in Utah real estate? I'll help you understand the market, see your options clearly and make the best decision for YOU.",
  openGraph: { type: "website", siteName: "Local with Lance", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // v0.6: no root canonical — it was inherited by every page and pointed them all at
  // the homepage. Pages that need one set their own; alternate hosts 301 instead.
};

// v0.7: fuller RealEstateAgent profile — service areas, locality, Google Business Profile.
const schema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#agent`,
  name: "Lance Anderson",
  alternateName: ["Local with Lance", "Lance the Realtor"],
  url: SITE_URL,
  image: `${SITE_URL}/images/lance-headshot.jpg`,
  logo: `${SITE_URL}/images/lance-the-realtor-logo.png`,
  telephone: PHONE_E164,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lehi",
    addressRegion: "UT",
    postalCode: "84043",
    addressCountry: "US",
  },
  areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
  hasMap: GOOGLE_BUSINESS_URL,
  sameAs: [
    GOOGLE_BUSINESS_URL,
    YOUTUBE_URL,
    "https://www.facebook.com/lance141",
    "https://www.instagram.com/lancea141",
    "https://www.tiktok.com/@lancea141",
    "https://www.linkedin.com/in/lance-anderson-617931b/",
    "https://www.zillow.com/profile/Lance141",
  ],
  worksFor: { "@type": "RealEstateAgent", name: BROKERAGE },
  memberOf: { "@type": "Organization", name: "UtahRealEstate.com / WFRMLS" },
  knowsAbout: ["Traverse Mountain real estate", "Lehi housing market", "Utah County home values", "Comparative market analysis"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${barlow.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-navy">
        <BuildBanner />
        <Nav />
        <main className="flex-1 pb-16 sm:pb-0">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
