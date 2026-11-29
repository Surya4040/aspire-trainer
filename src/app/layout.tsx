import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  ONLINE_COURSE_KEYWORDS_TN,
  FULL_AREA_SERVED_SCHEMA,
  buildDistrictKeywords
} from "@/lib/seo-metadata";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aspireinfoedu.in"),
  title: {
    default: "Aspire Info | College Technical Training & Trainer Services",
    template: "%s | Aspire Info"
  },
  description:
    "Aspire Info provides college-based technical training, Java Full Stack, AI, Generative AI, Python workshops and technical trainer services for educational institutions, along with application development and online courses.",
  keywords: [
    "college technical training",
    "technical training for engineering colleges",
    "java full stack training for colleges",
    "ai and generative ai workshops",
    "technical trainer services",
    "technical trainers for colleges",
    "industry-oriented student training",
    "arts and science college technical training",
    "30-hour and 40-hour college technical training",
    "semester-based technical training",
    "project-based learning for engineering students",
    "faculty development programs technical",
    "application development services",
    "college and institutional websites",
    ...ONLINE_COURSE_KEYWORDS_TN.slice(0, 12),
    ...buildDistrictKeywords([
      "college technical training in",
      "training vendors in",
      "technical trainers in"
    ]),
    "Aspire Info",
    "Aspire Info Education"
  ],
  authors: [{ name: "Aspire Info", url: "https://www.aspireinfoedu.in" }],
  creator: "Aspire Info",
  publisher: "Aspire Info",
  category: "education & technology",
  classification: "College Technical Training, Technical Trainer Services, Application Development, Online Courses",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  alternates: {
    canonical: "https://www.aspireinfoedu.in",
    languages: {
      "en-IN": "https://www.aspireinfoedu.in",
      "en-US": "https://www.aspireinfoedu.in",
    },
  },
  openGraph: {
    title: "Aspire Info | College Technical Training & Trainer Services",
    description:
      "Aspire Info partners with engineering and arts & science colleges to deliver practical technical workshops, Java Full Stack, AI, Generative AI, Python training, trainer sourcing, custom applications, and online courses.",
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
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aspire Info | College Technical Training & Trainer Services",
    description:
      "Aspire Info provides college-based technical training, workshops, technical trainer services, application development, and online IT courses.",
    images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512x512.png", type: "image/png", sizes: "512x512" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Tamil Nadu, Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Vellore, Tirunelveli, Bangalore",
    "geo.position": "11.0168;76.9558",
    "ICBM": "11.0168, 76.9558",
    "DC.title": "Aspire Info | College Technical Training & Trainer Services",
    "DC.creator": "Aspire Info",
    "DC.description":
      "Aspire Info provides college-based technical training, Java Full Stack, AI, Generative AI, Python workshops, technical trainer services, application development, and online courses.",
    "DC.subject":
      "college technical training, technical training for engineering colleges, java full stack training for colleges, ai and generative ai workshops, technical trainer services, application development, online courses",
    "DC.publisher": "Aspire Info",
    "DC.language": "en-IN",
    "rating": "general",
    "target": "all",
    "coverage": "Complete Tamil Nadu (All 38 Districts), Bangalore, South India, Pan-India",
    "distribution": "Global"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EducationalOrganization", "ProfessionalService"],
        "@id": "https://www.aspireinfoedu.in/#organization",
        "name": "Aspire Info",
        "alternateName": ["Aspire Info Education", "Aspire Info Training & Development"],
        "url": "https://www.aspireinfoedu.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.aspireinfoedu.in/icon-512x512.png",
          "width": 512,
          "height": 512
        },
        "image": "https://www.aspireinfoedu.in/icon-512x512.png",
        "description":
          "Aspire Info is a technology training and development initiative focused on college-based technical training, technical trainer providing services, application development, and online technical courses.",
        "email": "aspireinfo.edu@gmail.com",
        "telephone": "+918220924040",
        "hasMap": "https://share.google/K2tk7WqErcGum90bn",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641001",
          "addressCountry": "IN"
        },
        "areaServed": FULL_AREA_SERVED_SCHEMA,
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Aspire Info Institutional Services & Programs",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "College-Based Technical Training & Workshops",
                "description": "Java Full Stack, AI, Generative AI, Web Development, Python programming, 30-hour & 40-hour programs, semester-based training, project-based learning, and FDPs for engineering and arts & science colleges."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Technical Trainer Providing Services",
                "description": "Subject-specific technical trainer sourcing and deployment for Java Full Stack, Python, Web Dev, MERN/MEAN, AI, Generative AI, and Software Testing across short-term and long-term online/offline engagements."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Application Development Services",
                "description": "Modern websites, web application development, custom software, college and institutional websites, business apps, and e-commerce applications."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Course",
                "name": "Online Technical Courses",
                "description": "Online courses in Java Full Stack, Python Full Stack, MERN Stack, Web Development, Artificial Intelligence, Generative AI, and Data Science."
              }
            }
          ]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.aspireinfoedu.in/#website",
        "url": "https://www.aspireinfoedu.in",
        "name": "Aspire Info",
        "description": "College Technical Training & Trainer Services",
        "publisher": { "@id": "https://www.aspireinfoedu.in/#organization" },
        "inLanguage": "en-IN",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.aspireinfoedu.in/courses?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.aspireinfoedu.in/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What college technical training programs does Aspire Info provide?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info partners with engineering, arts and science colleges to deliver Java Full Stack Development, Artificial Intelligence, Generative AI, Web Development, and Python Programming through 1-day, 3-day, 5-day workshops, 30-hour & 40-hour skill programs, semester-based training, project-based learning, and FDPs."
            }
          },
          {
            "@type": "Question",
            "name": "Can Aspire Info provide subject-specific technical trainers to our institution or organization?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Through our Technical Trainer Services, Aspire Info sources and deploys trainers for Java Full Stack, Python, Web Development, MERN & MEAN Stack, AI, Generative AI, and Software Testing for short-term and long-term online or offline engagements."
            }
          },
          {
            "@type": "Question",
            "name": "Can college training syllabi and schedules be customized?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. The final syllabus, duration, batch schedule, and delivery method (online or offline) can be customized according to each college's specific academic requirements."
            }
          },
          {
            "@type": "Question",
            "name": "Does Aspire Info also build websites and offer online courses?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Alongside our primary college training and trainer services, Aspire Info builds custom web applications and college/business websites, and offers online technical courses across Java Full Stack, Python Full Stack, MERN Stack, Web Development, AI, Generative AI, and Data Science."
            }
          }
        ]
      }
    ]
  };

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-brand-950 text-white selection:bg-accent-500 selection:text-white">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
