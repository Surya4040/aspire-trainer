import type { Metadata } from "next";
import { ONLINE_COURSE_KEYWORDS_TN } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  title: "Online Cloud Practice IDE & Coding Portal | Best Online Courses in Tamil Nadu | Aspire Info",
  description: "Practice JavaScript, Python, and Java coding challenges online in Aspire Info's interactive Cloud IDE. Designed for college students and online IT learners across Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tirunelveli) and Bangalore.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/portal",
  },
  keywords: [
    ...ONLINE_COURSE_KEYWORDS_TN.slice(0, 12),
    "online coding ide tamil nadu",
    "cloud coding practice portal coimbatore chennai",
    "interactive javascript python java ide online",
    "engineering student coding practice portal tamil nadu",
    "aspire info practice code ide"
  ],
  openGraph: {
    title: "Online Cloud Practice IDE | Best Online IT Courses in Tamil Nadu | Aspire Info",
    description: "Write, test, and benchmark code online in JavaScript, Python & Java from anywhere in Tamil Nadu & India.",
    url: "https://www.aspireinfoedu.in/portal",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Aspire Info Cloud Practice Portal",
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
