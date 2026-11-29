import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Technical Trainer Services | Request a Technical Trainer | Aspire Info",
  description:
    "Aspire Info provides technical trainer sourcing and deployment for colleges, training institutes and organizations across Java Full Stack, Python, Web Development, MERN/MEAN, AI, Generative AI, and Software Testing.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/trainers",
  },
  keywords: [
    "technical trainer services",
    "technical trainers for colleges",
    "request a technical trainer",
    "java full stack trainers",
    "python trainers for colleges",
    "mern and mean stack trainers",
    "ai and generative ai trainers",
    "software testing and automation trainers",
    ...buildDistrictKeywords([
      "training vendors in",
      "hire technical trainers in",
      "corporate training vendors in",
    ]),
    "online and offline trainer services",
    "short-term and long-term training engagements"
  ],
  openGraph: {
    title: "Technical Trainer Services | Aspire Info",
    description:
      "Subject-specific technical trainer sourcing and deployment for educational institutions, training institutes, and corporate organizations.",
    url: "https://www.aspireinfoedu.in/trainers",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Technical Trainer Services - Aspire Info",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Trainer Services | Aspire Info",
    description:
      "Technical trainer sourcing and deployment for Java Full Stack, Python, Web Dev, MERN/MEAN, AI, GenAI & QA Automation.",
    images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
  },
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
    "name": "Technical Trainer Services",
    "provider": {
      "@type": "EducationalOrganization",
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
    "serviceType": "Technical Trainer Sourcing and Deployment",
    "description":
      "Subject-specific technical trainers for Java Full Stack, Python, Web Development, MERN & MEAN Stack, AI & Generative AI, and Software Testing across short-term and long-term online and offline engagements.",
    "areaServed": FULL_AREA_SERVED_SCHEMA,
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
