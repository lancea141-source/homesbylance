import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BuildBanner from "@/components/BuildBanner";
import MobileCallBar from "@/components/MobileCallBar";
import { SITE_URL } from "@/lib/site";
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
    default: "Local with Lance | Lance Anderson, Realtor \u2014 Traverse Mountain & Lehi, UT",
    template: "%s | Local with Lance",
  },
  description:
    "Lance Anderson, Realtor (URE/WFRMLS), Traverse Mountain & Lehi, Utah. Hyperlocal market data, neighborhood walkthroughs, and the guy who actually knows Utah.",
  // v0.6: no root canonical — it was inherited by every page and pointed them all at
  // the homepage. Pages that need one set their own; alternate hosts 301 instead.
};

const schema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Lance Anderson",
  alternateName: "Local with Lance",
  url: SITE_URL,
  image: `${SITE_URL}/images/lance-headshot.jpg`,
  telephone: "+1-801-860-5225",
  sameAs: [
    "https://www.youtube.com/@LocalwithLance",
    "https://www.facebook.com/lance141",
    "https://www.instagram.com/lancea141",
    "https://www.tiktok.com/@lancea141",
    "https://www.linkedin.com/in/lance-anderson-617931b/",
    "https://www.zillow.com/profile/Lance141",
  ],
  areaServed: [
    { "@type": "Place", name: "Traverse Mountain, Lehi, UT" },
    { "@type": "Place", name: "Utah County, UT" },
  ],
  memberOf: {
    "@type": "Organization",
    name: "UtahRealEstate.com / WFRMLS",
  },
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
