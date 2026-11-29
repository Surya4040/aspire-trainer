import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Application Development | Custom Web & College Software Development | Aspire Info",
  description:
    "Aspire Info develops modern websites, web applications, college and institutional websites, custom software, business apps, and e-commerce solutions for educational institutions, startups, and enterprises.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/web-services",
  },
  keywords: [
    "application development",
    "application development services",
    "college and institutional websites",
    "web application development",
    "custom software development",
    "website creation",
    "business application development",
    "e-commerce applications",
    ...buildDistrictKeywords([
      "application development in",
      "web application development in",
      "website development company in",
      "custom software development in",
    ]),
    "application development in bangalore",
    "website development company in bangalore"
  ],
  openGraph: {
    title: "Application Development Services | Aspire Info",
    description:
      "Modern websites, college institutional portals, custom software, business web applications, and e-commerce platforms.",
    url: "https://www.aspireinfoedu.in/web-services",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Application Development Services - Aspire Info",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Application Development Services | Aspire Info",
    description:
      "Custom websites, college portals, web applications, and business software engineered cleanly for performance and usability.",
    images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
  },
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
    "name": "Application Development Services",
    "provider": {
      "@type": "Organization",
      "name": "Aspire Info",
      "url": "https://www.aspireinfoedu.in",
      "hasMap": "https://share.google/K2tk7WqErcGum90bn",
      "telephone": "+918220924040",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
      },
    },
    "serviceType": "Website and Web Application Development",
    "description":
      "Website creation, web application development, college and institutional websites, custom software development, business applications, and e-commerce stores.",
    "areaServed": FULL_AREA_SERVED_SCHEMA,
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
