import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Training Vendors in Tamil Nadu, Coimbatore, Chennai & Bangalore | Hire Technical Trainers | Aspire Info",
  description: "Leading technical training vendor across complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Thanjavur & all 38 districts) and Bangalore. Deploy verified IT faculty for engineering college bootcamps, FDPs & corporate training in 48-72 hours.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/trainers",
  },
  keywords: [
    ...buildDistrictKeywords([
      "training vendors in",
      "college placement trainers in",
      "hire technical trainers in",
      "corporate training vendors in"
    ]),
    "training vendors in tamil nadu",
    "engineering college placement training vendors tamilnadu",
    "training ventors in coimbatore",
    "corporate training vendors in bangalore",
    "training vendors in bengaluru",
    "it corporate trainers in omr guindy chennai",
    "placement bootcamp trainers whitefield koramangala electronic city",
    "full stack trainers tamil nadu",
    "mern stack trainer chennai bangalore coimbatore",
    "java fullstack trainer tamil nadu bangalore",
    "sdet automation trainer bangalore chennai",
    "cloud devops trainer tamil nadu",
    "technical faculty staffing india"
  ],
  openGraph: {
    title: "Training Vendors Across Tamil Nadu, Chennai & Bangalore | Hire Technical Faculty | Aspire Info",
    description: "Deploy industry-vetted technical faculty for engineering college placement bootcamps and corporate workforce training across all 38 Tamil Nadu districts, Chennai & Bangalore.",
    url: "https://www.aspireinfoedu.in/trainers",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Hire Technical Trainers - Aspire Info Tamil Nadu & Bangalore",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Training Vendors in Tamil Nadu, Coimbatore, Chennai & Bangalore | Aspire Info",
    description: "Industry-vetted technical faculty for engineering colleges and corporate enterprises across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tamil Nadu, Coimbatore, Chennai, Madurai, Trichy, Salem, Bangalore",
    "DC.coverage": "Complete Tamil Nadu (38 Districts), Bangalore, India"
  }
};

export default function TrainersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const trainerSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.aspireinfoedu.in/trainers#service",
    "name": "Technical Faculty Staffing & Corporate Training Vendors in Tamil Nadu, Coimbatore, Chennai & Bangalore",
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
    "serviceType": "Technical Training & Faculty Staffing",
    "description": "On-demand technical faculty and corporate training vendors for engineering college bootcamps, student placement preparation, and workforce enterprise upskilling across all 38 districts of Tamil Nadu, Bangalore, and pan-India.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trainerSchema) }}
      />
      {children}
    </>
  );
}
