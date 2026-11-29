import type { Metadata } from "next";
import {
  ONLINE_COURSE_KEYWORDS_TN,
  COURSE_SEO_MAP,
  FULL_AREA_SERVED_SCHEMA,
  buildDistrictKeywords
} from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Online Courses | Learn Technology with Aspire Info",
  description:
    "Learn Java Full Stack, Python Full Stack, MERN Stack, Web Development, Artificial Intelligence, Generative AI, and Data Science online with Aspire Info across Tamil Nadu and India.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/courses",
  },
  keywords: [
    ...ONLINE_COURSE_KEYWORDS_TN,
    ...buildDistrictKeywords([
      "online software course in",
      "full stack developer course in",
      "python course in",
      "java training in"
    ]),
    "online courses aspire info",
    "java full stack online course",
    "python full stack online course",
    "mern stack online course",
    "generative ai online course",
    "artificial intelligence data science online course"
  ],
  openGraph: {
    title: "Online Courses | Learn Technology with Aspire Info",
    description:
      "Structured online technology programs in Java Full Stack, Python Full Stack, MERN Stack, Web Development, Artificial Intelligence, Generative AI, and Data Science.",
    url: "https://www.aspireinfoedu.in/courses",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/icon-512x512.png",
        width: 512,
        height: 512,
        alt: "Online Courses - Aspire Info",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Courses | Learn Technology with Aspire Info",
    description:
      "Practical live online technical programs across Java Full Stack, Python Full Stack, MERN, Web Dev, AI, Generative AI & Data Science.",
    images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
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
    "name": "Learn Technology with Aspire Info — Online Courses Catalog",
    "description":
      "Online technical learning tracks in Java Full Stack, Python Full Stack, MERN Stack, Web Development, Artificial Intelligence, Generative AI, and Data Science.",
    "itemListElement": Object.values(COURSE_SEO_MAP).map((course, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Course",
        "name": course.name,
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
          "inLanguage": "en-IN"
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
