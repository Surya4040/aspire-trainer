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
    default: "Aspire Info | Best Online Courses, Training Vendors & Web Application Development Across Tamil Nadu, Chennai, Coimbatore & Bangalore",
    template: "%s | Aspire Info"
  },
  description: "Aspire Info serves all of Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Thanjavur & all 38 districts) and Bangalore with best online practical IT certification courses (MERN, Java, Python, SDET, AI/ML), on-demand college & corporate technical training vendors, custom Next.js application development, and search engine digital marketing.",
  keywords: [
    // Best Online Courses Across Complete Tamil Nadu & India
    ...ONLINE_COURSE_KEYWORDS_TN,

    // Core Services Across All Major Tamil Nadu Cities & Districts
    ...buildDistrictKeywords([
      "training vendors in",
      "application development in",
      "best online course in",
      "digital marketing in",
      "seo company in"
    ]),

    // Primary Coimbatore & Local Search Intent Keywords
    "training ventors in coimbatore",
    "corporate training vendors in coimbatore",
    "technical training vendors in coimbatore",
    "college placement training vendors in coimbatore",
    "engineering college placement trainers coimbatore",
    "web application development in coimbatore",
    "website development company in coimbatore",
    "custom software development in coimbatore",
    "software development company in gandhipuram coimbatore",
    "web development in peelamedu saravanampatti coimbatore",
    "digital marketing search engine",
    "best seo services in coimbatore",
    "search engine optimization coimbatore",
    "google ads agency in coimbatore",
    "local seo services coimbatore",
    "hire technical trainers in coimbatore",
    "technical faculty recruitment coimbatore",
    "best it training institute in coimbatore with placement",
    "react js next js development company coimbatore",

    // Chennai Focused High-Intent Keywords
    "corporate training vendors in chennai",
    "technical training vendors in chennai",
    "hire technical trainers in chennai",
    "college placement trainers in chennai",
    "engineering college placement bootcamps chennai",
    "technical faculty staffing chennai",
    "it corporate trainers in omr guindy chennai",
    "web application development in chennai",
    "website development company in chennai",
    "custom software development company chennai",
    "next js development company in chennai",
    "react web app development chennai",
    "software development company in omr guindy velachery chennai",
    "digital marketing agency in chennai",
    "best seo services in chennai",
    "search engine optimization chennai",

    // Bangalore / Bengaluru Focused High-Intent Keywords
    "training vendors in bangalore",
    "training vendors in bengaluru",
    "corporate training vendors in bangalore",
    "technical training vendors in bangalore",
    "hire technical trainers in bangalore",
    "corporate it trainers in bangalore",
    "technical faculty staffing bangalore",
    "engineering college placement trainers bangalore",
    "placement bootcamp trainers whitefield koramangala electronic city",
    "application development in bangalore",
    "web application development in bangalore",
    "application development in bengaluru",
    "website development company in bangalore",
    "custom software development company in bangalore",
    "next js development company bangalore",
    "react js development company bangalore",
    "saas application development company bangalore",
    "software development company in koramangala hsr layout whitefield electronic city",
    "digital marketing in bangalore",
    "digital marketing agency in bangalore",
    "seo company in bangalore",
    "best seo services in bangalore",
    "search engine marketing agency bangalore",
    "google ads agency bangalore",

    // Complete Tamil Nadu Regional Authority
    "training vendors in tamil nadu",
    "corporate technical training vendors tamilnadu",
    "engineering college placement bootcamps across tamil nadu",
    "web application development agency tamil nadu",
    "digital marketing agency tamil nadu",
    "it training institute with placement tamil nadu",
    "Aspire Info Tamil Nadu",
    "Aspire Info Coimbatore",
    "Aspire Info Chennai",
    "Aspire Info Bangalore",
    "Aspire Info",
    "Aspire Info Edu"
  ],
  authors: [{ name: "Aspire Info", url: "https://www.aspireinfoedu.in" }],
  creator: "Aspire Info",
  publisher: "Aspire Info",
  category: "technology",
  classification: "Online IT Courses, Technical Training Vendors, Web Application Development, Digital Marketing",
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
    title: "Aspire Info | Best Online Courses, Training Vendors & Web Development Across Complete Tamil Nadu & Bangalore",
    description: "Serving all 38 districts of Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli) & Bangalore with live online IT courses, technical faculty staffing, Next.js app development, and SEO.",
    url: "https://www.aspireinfoedu.in",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.aspireinfoedu.in/logo.svg",
        width: 1200,
        height: 630,
        alt: "Aspire Info - Online IT Courses, Training Vendors & App Development across Tamil Nadu & Bangalore",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aspire Info | Online IT Courses, Training Vendors & Web App Development in Tamil Nadu & Bangalore",
    description: "Best online practical IT courses, corporate & college technical trainers, and Next.js application development across Complete Tamil Nadu & Bangalore.",
    images: ["https://www.aspireinfoedu.in/logo.svg"],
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
    "DC.title": "Aspire Info - Best Online IT Courses, Training Vendors & Application Development Across Tamil Nadu & Bangalore",
    "DC.creator": "Aspire Info",
    "DC.description": "Premier online IT certification courses with browser Cloud IDE, technical training vendors, Next.js web application development, and SEO agency serving all 38 districts of Tamil Nadu, Bangalore, and pan-India.",
    "DC.subject": "best online course in tamil nadu, best online course in coimbatore, best online course in chennai, online software courses madurai trichy salem erode tirunelveli vellore, training vendors tamil nadu, application development in coimbatore chennai bangalore, digital marketing search engine",
    "DC.publisher": "Aspire Info",
    "DC.language": "en-IN",
    "rating": "general",
    "target": "all",
    "revisit-after": "2 days",
    "coverage": "Complete Tamil Nadu (All 38 Districts), Chennai, Coimbatore, Madurai, Trichy, Salem, Tiruppur, Erode, Tirunelveli, Vellore, Thanjavur, Dindigul, Hosur, Nagercoil, Bangalore, Karnataka, South India, Pan-India",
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
        "@type": ["Organization", "LocalBusiness", "EducationalOrganization", "ProfessionalService"],
        "@id": "https://www.aspireinfoedu.in/#organization",
        "name": "Aspire Info",
        "alternateName": [
          "Aspire Info Tamil Nadu",
          "Aspire Info Coimbatore",
          "Aspire Info Chennai",
          "Aspire Info Bangalore",
          "Aspire Info Education",
          "Aspire Info Online Courses & Training Vendors"
        ],
        "url": "https://www.aspireinfoedu.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.aspireinfoedu.in/icon-512x512.png",
          "width": 512,
          "height": 512
        },
        "image": "https://www.aspireinfoedu.in/icon-512x512.png",
        "description": "Aspire Info is Tamil Nadu's premier provider of best online practical IT certification courses, technical training vendors for engineering colleges across all 38 Tamil Nadu districts, custom Next.js application development, and digital marketing SEO services.",
        "email": "aspireinfo.edu@gmail.com",
        "telephone": "+918220924040",
        "hasMap": "https://share.google/K2tk7WqErcGum90bn",
        "maps": "https://share.google/K2tk7WqErcGum90bn",
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Coimbatore",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641001",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "11.0168",
          "longitude": "76.9558"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "19:00"
        },
        "areaServed": FULL_AREA_SERVED_SCHEMA,
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "148",
          "bestRating": "5",
          "worstRating": "1"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Aspire Info Complete Tamil Nadu Online Courses & Services Catalog",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Course",
                "name": "Best Online IT Certification Courses Across Complete Tamil Nadu & Bangalore",
                "description": "Live instructor-led 3-month online courses in MERN Stack, Java Fullstack, Python Fullstack, SDET Automation, Playwright, and AI/ML with browser Cloud Practice IDE and placement support across all 38 districts of Tamil Nadu.",
                "provider": { "@id": "https://www.aspireinfoedu.in/#organization" }
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Technical Training Vendors Across Complete Tamil Nadu, Chennai & Bangalore",
                "description": "On-demand subject matter experts and corporate training vendors for engineering college bootcamps and enterprise workforce upskilling across all Tamil Nadu districts, Bangalore, and pan-India."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Application Development & Modern Web Engineering in Tamil Nadu & Bangalore",
                "description": "Custom Next.js, React, and full-stack web application development, corporate portals, and e-commerce stores for businesses across Coimbatore, Chennai, Madurai, Trichy, Salem, Bangalore, and India."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Digital Marketing & Search Engine Optimization (SEO) in Tamil Nadu & Bangalore",
                "description": "Page-1 Google organic search engine ranking optimization, targeted Google Search Ads, and lead generation across Tamil Nadu, Bangalore, and pan-India."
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
        "description": "Best Online Courses, Training Vendors & Web Application Development across Complete Tamil Nadu, Chennai, Coimbatore & Bangalore",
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
            "name": "Which is the best online IT course across Tamil Nadu for software jobs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info offers job-oriented online courses accessible from anywhere across all 38 districts of Tamil Nadu (Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Tirunelveli, Thanjavur, Hosur, Nagercoil), covering MERN Stack, Java Fullstack, Python Fullstack, SDET Automation, Playwright, and AI/ML with browser Cloud IDE coding labs."
            }
          },
          {
            "@type": "Question",
            "name": "Who are the top technical training vendors across Tamil Nadu, Chennai, and Bangalore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info supplies verified technical trainers and placement bootcamp instructors across complete Tamil Nadu, Chennai (OMR, Guindy), and Bangalore (Whitefield, Koramangala, Electronic City) with rapid 48 to 72 hour faculty shortlisting."
            }
          },
          {
            "@type": "Question",
            "name": "Which company provides custom web application development in Coimbatore, Chennai, and Bangalore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info provides custom Next.js web application development, SaaS portals, e-commerce websites, and enterprise software across Coimbatore, Chennai, Madurai, Trichy, Salem, Bangalore, and pan-India with 95+ Google PageSpeed performance."
            }
          },
          {
            "@type": "Question",
            "name": "How does Aspire Info help businesses with digital marketing and search engines across Tamil Nadu?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info delivers technical SEO, Google Business Profile optimization, and ROI-focused Google Search Ads for companies across Coimbatore, Chennai, Madurai, Trichy, Salem, Tiruppur, Erode, and Bangalore."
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
