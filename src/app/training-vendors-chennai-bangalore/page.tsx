import type { Metadata } from 'next';
import { SeoLandingPage } from '@/components/sections/SeoLandingPage';

export const metadata: Metadata = {
  title: "Training Vendors in Chennai & Bangalore | Corporate & College Technical Trainers | Aspire Info",
  description: "Technical trainer services serving Chennai (OMR, Guindy, Velachery) and Bangalore (Whitefield, Electronic City, Koramangala, HSR Layout) across Java Full Stack, Python, MERN/MEAN, AI, Generative AI, and Software Testing.",
  alternates: {
    canonical: "https://www.aspireinfoedu.in/training-vendors-chennai-bangalore",
  },
  keywords: [
    "training vendors in chennai",
    "training vendors in bangalore",
    "training vendors in bengaluru",
    "corporate training vendors in bangalore",
    "corporate training vendors in chennai",
    "hire technical trainers in chennai",
    "hire technical trainers in bangalore",
    "technical trainer services omr guindy whitefield electronic city"
  ],
  openGraph: {
    title: "Training Vendors in Chennai & Bangalore | Aspire Info",
    description: "Subject-specific technical trainer sourcing across Chennai OMR/Guindy and Bangalore Whitefield/Electronic City/Koramangala.",
    url: "https://www.aspireinfoedu.in/training-vendors-chennai-bangalore",
    siteName: "Aspire Info",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.aspireinfoedu.in/icon-512x512.png", width: 512, height: 512, alt: "Training Vendors in Chennai and Bangalore" }]
  }
};

export default function TrainingVendorsChennaiBangalorePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": "Technical Training Vendors in Chennai & Bangalore",
        "provider": {
          "@type": "EducationalOrganization",
          "name": "Aspire Info",
          "url": "https://www.aspireinfoedu.in",
          "telephone": "+918220924040",
          "hasMap": "https://share.google/K2tk7WqErcGum90bn"
        },
        "areaServed": [
          "Chennai", "OMR", "Guindy", "Velachery", "Sholinganallur",
          "Bangalore", "Bengaluru", "Whitefield", "Electronic City", "Koramangala", "HSR Layout", "Manyata Tech Park"
        ],
        "description": "Subject-specific technical trainer services and college workshops across Chennai and Bangalore."
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Does Aspire Info provide corporate IT training vendors in Bangalore and Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Aspire Info supplies practicing technical trainers for corporate teams, training institutes, and colleges across Bangalore (Whitefield, Electronic City, Koramangala) and Chennai (OMR, Guindy, Tambaram)."
            }
          },
          {
            "@type": "Question",
            "name": "Which tech stacks are available for Chennai and Bangalore training batches?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Java Full Stack, Python, Web Development, MERN & MEAN Stack, Artificial Intelligence, Generative AI, and Software Testing & Automation."
            }
          }
        ]
      }
    ]
  };

  return (
    <SeoLandingPage
      badge="Chennai & Bangalore Services"
      h1Top="Training Vendors In"
      h1Highlight="Chennai & Bangalore."
      subtitle="Colleges, training institutes, and corporate L&D teams across Chennai and Bangalore rely on Aspire Info for subject-specific technical trainers and practical workshops."
      overviewTitle="Practical Technical Faculty Across South India's Tech Hubs"
      overviewParagraphs={[
        "Institutions and tech teams in Chennai (OMR, Siruseri, Guindy, Velachery) and Bangalore (Whitefield, Electronic City, Koramangala, HSR Layout, Manyata Tech Park) value trainers who combine production awareness with structured live coding instruction.",
        "Aspire Info matches technical trainers across full-stack engineering, Python, AI, Generative AI, and software testing for both short-term workshops and extended training engagements."
      ]}
      serviceHighlights={[
        {
          title: "Corporate Onboarding & Tech Upskilling",
          desc: "Practical technical trainer deployment aligned with internal software engineering frameworks.",
          points: [
            "Java Full Stack, Spring Boot, React & Angular",
            "Python, MERN Stack & MEAN Stack",
            "Online live or onsite corporate classroom delivery"
          ]
        },
        {
          title: "Software Testing & Automation Trainers",
          desc: "Hands-on trainers helping QA analysts adopt reliable automated testing frameworks.",
          points: [
            "Selenium WebDriver with Java or Python",
            "Playwright end-to-end testing in TypeScript",
            "REST API & framework labs"
          ]
        },
        {
          title: "College Workshops & Semester Programs",
          desc: "Academic collaborations for 1-day, 3-day, 5-day, 30-hour, and 40-hour student batches.",
          points: [
            "Live coding sessions & real-time assignments",
            "Mini-project implementation support",
            "Customizable college syllabus integration"
          ]
        },
        {
          title: "Artificial Intelligence & Generative AI",
          desc: "Guided workshops exploring LLM concepts, prompt engineering, machine learning foundations, and AI tools.",
          points: [
            "AI & Machine Learning introduction",
            "Generative AI productivity tools",
            "Practical workshop mini-projects"
          ]
        }
      ]}
      serviceAreasTitle="Active Zones in Chennai & Bangalore"
      serviceAreas={[
        "OMR Chennai", "Guindy", "Velachery", "Sholinganallur", "Siruseri IT Park", "Tambaram",
        "Whitefield", "Electronic City", "Koramangala", "HSR Layout", "Indiranagar", "Manyata Tech Park", "Bellandur"
      ]}
      faqs={[
        {
          question: "Does Aspire Info provide corporate IT training vendors in Bangalore and Chennai?",
          answer: "Yes. Aspire Info supplies practicing technical trainers for corporate teams, training institutes, and colleges across Bangalore (Whitefield, Electronic City, Koramangala) and Chennai (OMR, Guindy, Tambaram)."
        },
        {
          question: "How do we submit a trainer requirement?",
          answer: "Submit your organization name, required technology, training duration, and preferred delivery mode on our Technical Trainer Services page."
        }
      ]}
      primaryCta={{ label: "Request a Technical Trainer", href: "/trainers" }}
      secondaryCta={{ label: "Explore College Training", href: "/college-training" }}
      schema={schema}
    />
  );
}
