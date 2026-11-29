import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CollegeTrainingSection } from "@/components/sections/CollegeTrainingSection";
import { Features } from "@/components/sections/Features";
import { CareerOutcomes } from "@/components/sections/CareerOutcomes";
import { TrainerServicesSection } from "@/components/sections/TrainerServicesSection";
import { AppDevelopmentSection } from "@/components/sections/AppDevelopmentSection";
import { CoursesHighlight } from "@/components/sections/CoursesHighlight";

export const metadata: Metadata = {
  title: {
    absolute: "Aspire Info | College Technical Training & Trainer Services",
  },
  description:
    "Aspire Info provides college-based technical training, Java Full Stack, AI, Generative AI, Python workshops and technical trainer services for educational institutions.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in",
  },
  keywords: [
    "college technical training",
    "technical training for engineering colleges",
    "java full stack training for colleges",
    "ai and generative ai workshops",
    "technical trainer services",
    "technical trainers for colleges",
    "industry-oriented student training",
    "arts and science college skill development",
    "30-hour 40-hour college technical training",
    "application development services",
    "online technical courses tamil nadu",
    "training vendors in coimbatore chennai bangalore",
  ],
  openGraph: {
    title: "Aspire Info | College Technical Training & Trainer Services",
    description:
      "Aspire Info partners with educational institutions to deliver practical technical training, hands-on workshops, technical trainer sourcing, custom applications, and online courses.",
    url: "https://www.aspireinfoedu.in",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Aspire Info - College Technical Training & Trainer Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aspire Info | College Technical Training & Trainer Services",
    description:
      "College-based technical training, Java Full Stack, AI, Generative AI, Python workshops and technical trainer services.",
    images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <CollegeTrainingSection />
      <Features />
      <CareerOutcomes />
      <TrainerServicesSection />
      <AppDevelopmentSection />
      <CoursesHighlight />
    </>
  );
}
