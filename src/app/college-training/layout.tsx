import type { Metadata } from "next";
import { FULL_AREA_SERVED_SCHEMA } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "College Training | Technical Training & Workshops for Colleges | Aspire Info",
  description:
    "Aspire Info partners with engineering, arts and science colleges to deliver Java Full Stack, Artificial Intelligence, Generative AI, Web Development, Python workshops, 30-hour & 40-hour programs, semester-based training, and FDPs.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/college-training",
  },
  keywords: [
    "college technical training",
    "technical training for engineering colleges",
    "java full stack training for colleges",
    "ai and generative ai workshops",
    "python programming workshops for colleges",
    "arts and science college technical skill training",
    "30-hour and 40-hour college training programs",
    "semester-based technical training",
    "project-based learning for engineering students",
    "faculty development programs technical",
    "college training vendors tamil nadu coimbatore chennai"
  ],
  openGraph: {
    title: "Technical Training for Colleges | Workshops, 30–40 Hr & Semester Programs | Aspire Info",
    description:
      "Partner with Aspire Info for hands-on workshops, Java Full Stack, AI, Generative AI, Python, and semester-based technical training tailored for college departments.",
    url: "https://www.aspireinfoedu.in/college-training",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Aspire Info - Technical Training for Colleges"
      }
    ]
  }
};

export default function CollegeTrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const collegeServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.aspireinfoedu.in/college-training#service",
    "name": "College-Based Technical Training & Workshops",
    "provider": {
      "@type": "EducationalOrganization",
      "name": "Aspire Info",
      "url": "https://www.aspireinfoedu.in",
      "telephone": "+918220924040",
      "email": "aspireinfo.edu@gmail.com"
    },
    "serviceType": "College Technical Training & Skill Development",
    "description":
      "Industry-oriented technical training programs, workshops, 30-hour & 40-hour modules, semester-based training, project-based learning, AI & Generative AI workshops, and FDPs for engineering, arts & science colleges.",
    "areaServed": FULL_AREA_SERVED_SCHEMA
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collegeServiceSchema) }}
      />
      {children}
    </>
  );
}
