import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CoreServices } from "@/components/sections/CoreServices";
import { DomainShowcase } from "@/components/sections/DomainShowcase";
import { Features } from "@/components/sections/Features";
import { CareerOutcomes } from "@/components/sections/CareerOutcomes";
import { CoursesHighlight } from "@/components/sections/CoursesHighlight";
import { ONLINE_COURSE_KEYWORDS_TN, buildDistrictKeywords } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Aspire Info | Best Online Courses, Training Vendors & Web Application Development Across Tamil Nadu, Coimbatore, Chennai & Bangalore",
  description: "Aspire Info delivers the best online IT courses across complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli) and Bangalore, plus college/corporate technical training vendors, Next.js application development, and SEO services.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in",
  },
  keywords: [
    ...ONLINE_COURSE_KEYWORDS_TN,
    ...buildDistrictKeywords([
      "training vendors in",
      "application development in",
      "best online course in"
    ]),
    "training ventors in coimbatore",
    "digital marketing search engine",
    "seo company in coimbatore chennai bangalore",
    "best online course tamil nadu with certificate and placement",
    "software development company in koramangala whitefield bangalore"
  ],
  openGraph: {
    title: "Aspire Info | Best Online Courses, Training Vendors & Application Development in Tamil Nadu & Bangalore",
    description: "Join job-oriented online courses across all 38 districts of Tamil Nadu, hire vetted technical college/corporate trainers, or build custom Next.js web applications.",
    url: "https://www.aspireinfoedu.in",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Aspire Info Tamil Nadu Chennai Coimbatore Bangalore",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aspire Info | Online IT Courses, Training Vendors & App Dev Across Tamil Nadu",
    description: "Best online practical IT courses, technical faculty staffing, and custom web application development across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  }
};

export default function Home() {
  return (
    <>
      <Hero />
      <CoreServices />
      <DomainShowcase />
      <Features />
      <CareerOutcomes />
      <CoursesHighlight />
    </>
  );
}
