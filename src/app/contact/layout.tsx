import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, ONLINE_COURSE_KEYWORDS_TN } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Contact Aspire Info | Online Courses, Training Vendors & Software Solutions Across Tamil Nadu & Bangalore",
  description: "Contact Aspire Info serving complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli) and Bangalore. Call +91 8220924040 or email aspireinfo.edu@gmail.com for online IT course admissions, trainer deployment, custom app development, and SEO.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/contact",
  },
  keywords: [
    ...ONLINE_COURSE_KEYWORDS_TN.slice(0, 8),
    "contact aspire info coimbatore",
    "contact aspire info chennai",
    "contact aspire info bangalore",
    "contact aspire info tamil nadu",
    "aspire info phone number",
    "aspire info google location",
    "online course admission inquiry tamil nadu",
    "hire technical trainers contact chennai bangalore",
    "training vendors in tamil nadu contact",
    "application development consultation coimbatore chennai bangalore"
  ],
  openGraph: {
    title: "Contact Aspire Info Tamil Nadu | Online Courses, Training Vendors & App Dev",
    description: "Connect with our team for online IT certification admissions, technical faculty staffing, web application development, and digital marketing across Complete Tamil Nadu & Bangalore.",
    url: "https://www.aspireinfoedu.in/contact",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Contact Aspire Info Tamil Nadu",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Aspire Info Tamil Nadu",
    description: "Call +91 8220924040 for online IT courses, trainer recruitment, and custom software across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.aspireinfoedu.in/contact#webpage",
    "name": "Contact Aspire Info Tamil Nadu, Coimbatore, Chennai & Bangalore",
    "url": "https://www.aspireinfoedu.in/contact",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Aspire Info",
      "telephone": "+918220924040",
      "email": "aspireinfo.edu@gmail.com",
      "hasMap": "https://share.google/K2tk7WqErcGum90bn",
      "areaServed": FULL_AREA_SERVED_SCHEMA,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "postalCode": "641001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "11.0168",
        "longitude": "76.9558"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      {children}
    </>
  );
}
