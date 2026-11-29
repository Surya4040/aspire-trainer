import type { Metadata } from 'next';
import { SeoLandingPage } from '@/components/sections/SeoLandingPage';

export const metadata: Metadata = {
  title: "Training Vendors in Coimbatore | Engineering College & Corporate IT Trainers | Aspire Info",
  description: "Trusted technical training vendor in Coimbatore providing industry-oriented faculty across Java Full Stack, Python, MERN, AI, Generative AI, and Testing for college workshops, FDPs, and corporate training.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/training-vendors-coimbatore",
  },
  keywords: [
    "training vendors in coimbatore",
    "training ventors in coimbatore",
    "corporate training vendors in coimbatore",
    "college technical training coimbatore",
    "hire technical trainers in coimbatore",
    "technical trainers for colleges coimbatore"
  ],
  openGraph: {
    title: "Training Vendors in Coimbatore | Aspire Info",
    description: "Industry-oriented technical faculty for Coimbatore college workshops, semester training, and enterprise upskilling.",
    url: "https://www.aspireinfoedu.in/training-vendors-coimbatore",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.aspireinfoedu.in/icon-512x512.png", width: 512, height: 512, alt: "Training Vendors in Coimbatore" }]
  }
};

export default function TrainingVendorsCoimbatorePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": "Technical Training Vendors in Coimbatore",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Aspire Info",
          "url": "https://www.aspireinfoedu.in",
          "telephone": "+918220924040",
          "hasMap": "https://share.google/K2tk7WqErcGum90bn",
          "address": { "@type": "PostalAddress", "addressLocality": "Coimbatore", "addressRegion": "Tamil Nadu", "addressCountry": "IN" }
        },
        "areaServed": ["Coimbatore", "Pollachi", "Tiruppur", "Erode", "Salem", "Tamil Nadu"],
        "description": "Technical training and trainer sourcing services for Coimbatore colleges, training institutes, and corporate organizations."
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What technical trainer services does Aspire Info offer in Coimbatore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aspire Info provides subject-specific technical trainers for Java Full Stack, Python, Web Development, MERN & MEAN Stack, AI, Generative AI, and Software Testing for Coimbatore colleges and organizations."
            }
          },
          {
            "@type": "Question",
            "name": "Can training syllabus and schedule be customized for our college?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Final syllabus depth, duration (1-day workshops through semester modules), and online/offline delivery are customized according to each college's academic needs."
            }
          }
        ]
      }
    ]
  };

  return (
    <SeoLandingPage
      badge="Coimbatore Institutional Partner"
      h1Top="Technical Training"
      h1Highlight="Vendors in Coimbatore."
      subtitle="Partner with Aspire Info for college technical workshops, 30-hour and 40-hour skill programs, semester-based training, and subject-specific trainer deployment across Coimbatore."
      overviewTitle="Institutional Training Partner for Coimbatore Colleges & Enterprises"
      overviewParagraphs={[
        "Coimbatore hosts one of South India's strongest concentrations of engineering, arts & science colleges alongside modern IT teams. Academic coordinators rely on Aspire Info for practical, live coding sessions instead of slide-only theory.",
        "Whether organizing a department workshop in Peelamedu, skill modules in Saravanampatti, or specialized training in Gandhipuram, we match subject-specific trainers to your exact syllabus and timeline."
      ]}
      serviceHighlights={[
        {
          title: "College Workshops & Skill Modules",
          desc: "1-day, 3-day, 5-day, 30-hour, and 40-hour practical training tailored for department students.",
          points: [
            "Java Full Stack Development & Spring Boot",
            "Artificial Intelligence & Generative AI labs",
            "Python Programming, Web Dev & project work"
          ]
        },
        {
          title: "Corporate & Institute Trainer Deployment",
          desc: "Targeted short-term and long-term trainer engagements for training institutes and corporate teams.",
          points: [
            "MERN, MEAN & Java Full Stack specialists",
            "Software Testing & QA Automation trainers",
            "Online live or in-person on-site delivery"
          ]
        },
        {
          title: "Faculty Development Programs (FDPs)",
          desc: "Applied workshops empowering faculty teams with modern full-stack, AI, and productivity tooling where applicable.",
          points: [
            "Structured hands-on coding labs",
            "Practical mini-project patterns",
            "Flexible academic scheduling"
          ]
        },
        {
          title: "Customizable Curriculum & Delivery",
          desc: "Programs structured around department syllabi, batch sizes, and preferred academic dates.",
          points: [
            "Custom syllabus alignment per department",
            "Online or offline campus delivery options",
            "Transparent direct coordination"
          ]
        }
      ]}
      serviceAreasTitle="College & Corporate Coverage Across Coimbatore & Kongu Region"
      serviceAreas={[
        "Coimbatore", "Peelamedu", "Saravanampatti", "Gandhipuram", "Pollachi",
        "Tiruppur", "Erode", "Salem", "Namakkal", "Karur", "Chennai", "Bangalore"
      ]}
      faqs={[
        {
          question: "What technical trainer services does Aspire Info offer in Coimbatore?",
          answer: "Aspire Info provides subject-specific technical trainers for Java Full Stack, Python, Web Development, MERN & MEAN Stack, AI, Generative AI, and Software Testing for Coimbatore colleges and organizations."
        },
        {
          question: "Do you handle both onsite college batches and online live training?",
          answer: "Yes. Our trainers conduct offline campus batches throughout Coimbatore, Pollachi, Tiruppur, and Erode as well as live interactive online cohorts across India."
        }
      ]}
      primaryCta={{ label: "Request a Technical Trainer", href: "/trainers" }}
      secondaryCta={{ label: "Explore College Training", href: "/college-training" }}
      schema={schema}
    />
  );
}
