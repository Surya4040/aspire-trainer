import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Application Development in Tamil Nadu, Coimbatore, Chennai & Bangalore | Custom Next.js Web Agency | Aspire Info",
  description: "Premier web application development company serving complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Hosur) and Bangalore. Custom Next.js web applications, SaaS portals, corporate websites & e-commerce stores with 95+ PageSpeed.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/web-services",
  },
  keywords: [
    ...buildDistrictKeywords([
      "application development in",
      "web application development in",
      "website development company in",
      "custom software development in"
    ]),
    "software development company in gandhipuram coimbatore",
    "web development in peelamedu saravanampatti coimbatore",
    "next js development company coimbatore",
    "next js development company in chennai",
    "software development company in omr guindy velachery chennai",
    "application development in bangalore",
    "application development in bengaluru",
    "website development company in bangalore",
    "next js development company bangalore",
    "saas application development company bangalore",
    "software development company in koramangala hsr layout whitefield electronic city",
    "web application development agency tamil nadu"
  ],
  openGraph: {
    title: "Application Development Across Tamil Nadu, Chennai & Bangalore | Aspire Info",
    description: "High-performance Next.js web application development, SaaS dashboards & enterprise portals across all Tamil Nadu districts and Bangalore.",
    url: "https://www.aspireinfoedu.in/web-services",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Application Development Across Tamil Nadu & Bangalore - Aspire Info",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Application Development in Tamil Nadu, Coimbatore, Chennai & Bangalore | Aspire Info",
    description: "Bespoke web applications, SaaS platforms, and Next.js engineering across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tamil Nadu, Coimbatore, Chennai, Madurai, Trichy, Salem, Bangalore",
    "DC.coverage": "Complete Tamil Nadu (38 Districts), Bangalore, India"
  }
};

export default function WebServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const webServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.aspireinfoedu.in/web-services#service",
    "name": "Web Application Development & Custom Software Across Tamil Nadu, Chennai & Bangalore",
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
    "serviceType": "Application Development & Web Engineering",
    "description": "Custom Next.js web application development, responsive corporate portals, cloud SaaS software, and database architectures across all 38 districts of Tamil Nadu, Bangalore, and pan-India.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webServiceSchema) }}
      />
      {children}
    </>
  );
}
