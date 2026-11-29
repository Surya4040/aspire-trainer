import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Digital Marketing Search Engine & SEO Services in Tamil Nadu, Coimbatore, Chennai & Bangalore | Aspire Info",
  description: "Dominant digital marketing and search engine optimization (SEO) company serving complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli) and Bangalore. Page-1 Google search rankings, Google Ads PPC, and ROI lead generation.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/digital-marketing",
  },
  keywords: [
    ...buildDistrictKeywords([
      "digital marketing in",
      "seo company in",
      "best seo services in",
      "digital marketing agency in"
    ]),
    "digital marketing search engine",
    "search engine optimization coimbatore",
    "search engine optimization chennai",
    "search engine optimization bangalore",
    "google ads agency in coimbatore chennai bangalore",
    "digital marketing agency in bengaluru",
    "seo agency in koramangala whitefield bangalore",
    "seo services in omr guindy chennai",
    "local seo services tamil nadu",
    "b2b lead generation agency tamil nadu karnataka"
  ],
  openGraph: {
    title: "Digital Marketing Search Engine & SEO Across Tamil Nadu, Chennai & Bangalore | Aspire Info",
    description: "Results-driven digital marketing and SEO services across all 38 districts of Tamil Nadu and Bangalore. Secure Page-1 Google rankings.",
    url: "https://www.aspireinfoedu.in/digital-marketing",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Digital Marketing SEO Agency Tamil Nadu & Bangalore - Aspire Info",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing & SEO Services in Tamil Nadu, Chennai & Bangalore | Aspire Info",
    description: "Page-1 Google ranking, Google Ads PPC, and search engine optimization across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tamil Nadu, Coimbatore, Chennai, Madurai, Trichy, Salem, Bangalore",
    "DC.coverage": "Complete Tamil Nadu (38 Districts), Bangalore, India"
  }
};

export default function DigitalMarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const marketingSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.aspireinfoedu.in/digital-marketing#service",
    "name": "Digital Marketing & Search Engine Optimization (SEO) Across Tamil Nadu, Chennai & Bangalore",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Aspire Info",
      "url": "https://www.aspireinfoedu.in",
      "hasMap": "https://share.google/K2tk7WqErcGum90bn",
      "telephone": "+918220924040",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      }
    },
    "serviceType": "Digital Marketing & SEO",
    "description": "Full-funnel digital marketing, search engine optimization (SEO), Google Search Ads, and local search visibility services for businesses across all 38 districts of Tamil Nadu, Bangalore, and pan-India.",
    "areaServed": FULL_AREA_SERVED_SCHEMA,
    "offers": {
      "@type": "Offer",
      "price": "Contact for quote",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(marketingSchema) }}
      />
      {children}
    </>
  );
}
