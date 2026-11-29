import type { Metadata } from "next";
import {
  ONLINE_COURSE_KEYWORDS_TN,
  COURSE_SEO_MAP,
  FULL_AREA_SERVED_SCHEMA,
  buildDistrictKeywords
} from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Best Online Courses in Tamil Nadu, Coimbatore, Chennai & Bangalore | IT Training with Placement | Aspire Info",
  description: "Enroll in the best online IT courses across complete Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Thanjavur, Hosur, Nagercoil & all 38 districts) and Bangalore. Live mentor-led MERN Stack, Java, Python, SDET Automation & AI/ML tracks with browser Cloud IDE and placement support.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/courses",
  },
  keywords: [
    ...ONLINE_COURSE_KEYWORDS_TN,
    ...buildDistrictKeywords([
      "online software course in",
      "it training institute in",
      "full stack developer course in",
      "python course in",
      "java training in",
      "software testing course in"
    ]),
    "software courses in coimbatore with placement",
    "software courses in chennai with placement",
    "software courses in bangalore with placement",
    "it courses in bangalore with placement",
    "online coding classes with placement assistance tamil nadu",
    "best software training institute in tamil nadu with 100 percent placement",
    "live online project training tamilnadu engineering students"
  ],
  openGraph: {
    title: "Best Online Courses in Tamil Nadu, Coimbatore, Chennai & Bangalore | Aspire Info",
    description: "Hands-on online IT certification courses across all 38 districts of Tamil Nadu & Bangalore with browser Cloud IDE and placement mentorship in MERN, Java, Python, SDET & AI/ML.",
    url: "https://www.aspireinfoedu.in/courses",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Best Online Courses in Tamil Nadu, Coimbatore, Chennai & Bangalore - Aspire Info",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Online Courses Across Complete Tamil Nadu & Bangalore | Aspire Info",
    description: "Live instructor-led online IT courses across Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tirunelveli & Bangalore with Cloud IDE practice.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tamil Nadu, Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Bangalore",
    "DC.coverage": "Complete Tamil Nadu (38 Districts), Bangalore, India"
  }
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const coursesCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://www.aspireinfoedu.in/courses#catalog",
    "name": "Best Online IT Certification Courses Across Complete Tamil Nadu & Bangalore",
    "description": "Job-oriented online software engineering & QA certification programs available across all 38 districts of Tamil Nadu and Bangalore featuring browser Cloud Practice IDE and placement support.",
    "itemListElement": Object.values(COURSE_SEO_MAP).map((course, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Course",
        "name": `${course.name} — Tamil Nadu & Pan-India`,
        "description": course.shortDesc,
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Aspire Info",
          "url": "https://www.aspireinfoedu.in"
        },
        "url": `https://www.aspireinfoedu.in/courses/${course.slug}`,
        "areaServed": FULL_AREA_SERVED_SCHEMA,
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "inLanguage": "en-IN",
          "courseWorkload": course.duration === "2 Months" ? "PT8W" : "PT12W"
        }
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesCatalogSchema) }}
      />
      {children}
    </>
  );
}
