/**
 * Centralized metadata constants and Schema.org builders for Complete Tamil Nadu,
 * Chennai, Coimbatore, Bangalore, and Online Courses SEO.
 */

export const TAMIL_NADU_DISTRICTS: readonly string[] = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Tiruchirappalli",
  "Trichy",
  "Salem",
  "Tiruppur",
  "Erode",
  "Tirunelveli",
  "Vellore",
  "Thoothukudi",
  "Tuticorin",
  "Thanjavur",
  "Dindigul",
  "Krishnagiri",
  "Hosur",
  "Karur",
  "Namakkal",
  "Kanchipuram",
  "Chengalpattu",
  "Tiruvallur",
  "Cuddalore",
  "Viluppuram",
  "Villupuram",
  "Kallakurichi",
  "Tiruvannamalai",
  "Ranipet",
  "Tirupathur",
  "Dharmapuri",
  "Nagapattinam",
  "Mayiladuthurai",
  "Tiruvarur",
  "Ariyalur",
  "Perambalur",
  "Pudukkottai",
  "Sivagangai",
  "Ramanathapuram",
  "Theni",
  "Virudhunagar",
  "Sivakasi",
  "Tenkasi",
  "Kanniyakumari",
  "Nagercoil",
  "Nilgiris",
  "Ooty",
  "Pollachi",
  "Kumbakonam"
];

export const CORE_TN_CITIES: readonly string[] = [
  "Coimbatore",
  "Chennai",
  "Madurai",
  "Trichy",
  "Salem",
  "Erode",
  "Tiruppur",
  "Tirunelveli",
  "Vellore",
  "Thanjavur",
  "Thoothukudi",
  "Dindigul",
  "Hosur",
  "Nagercoil",
  "Karur",
  "Namakkal",
  "Pollachi",
  "Kanchipuram"
];

export const ONLINE_COURSE_KEYWORDS_TN: readonly string[] = [
  "best online course in tamil nadu",
  "best online courses in tamilnadu",
  "online it courses in tamil nadu with placement",
  "online software courses in tamil nadu",
  "live online coding classes in tamil nadu",
  "best online course in coimbatore",
  "best online course in chennai",
  "best online course in madurai",
  "best online course in trichy",
  "best online course in salem",
  "best online course in erode",
  "best online course in tiruppur",
  "best online course in tirunelveli",
  "best online course in vellore",
  "best online course in thanjavur",
  "best online course in thoothukudi",
  "best online course in dindigul",
  "best online course in hosur",
  "best online course in nagercoil",
  "best online course in karur namakkal",
  "best online course in kanchipuram chengalpattu",
  "best online course in cuddalore villupuram",
  "best online course in sivakasi virudhunagar",
  "best online course in theni pudukkottai ramanathapuram",
  "best online course in bangalore",
  "online mern stack course in tamil nadu",
  "online java fullstack course in tamil nadu",
  "online python fullstack course in tamil nadu",
  "online sdet automation testing course tamil nadu",
  "online playwright testing course in tamil nadu",
  "online ai ml certification course tamil nadu",
  "online coding bootcamp with certificate and placement tamil nadu",
  "job oriented online software training tamil nadu",
  "online computer programming course with cloud ide india"
];

export const FULL_AREA_SERVED_SCHEMA = [
  ...TAMIL_NADU_DISTRICTS.map((city) => ({ "@type": "City", name: city })),
  { "@type": "AdministrativeArea", name: "Gandhipuram, Peelamedu, Saravanampatti, RS Puram, Thudiyalur, Coimbatore" },
  { "@type": "AdministrativeArea", name: "OMR, Guindy, Velachery, T Nagar, Sholinganallur, Siruseri, Tambaram, Chennai" },
  { "@type": "City", name: "Bengaluru" },
  { "@type": "City", name: "Bangalore" },
  { "@type": "AdministrativeArea", name: "Koramangala, HSR Layout, Whitefield, Electronic City, Indiranagar, Bellandur, Manyata Tech Park, Bangalore" },
  { "@type": "City", name: "Hyderabad" },
  { "@type": "City", name: "Kochi" },
  { "@type": "State", name: "Tamil Nadu" },
  { "@type": "State", name: "Karnataka" },
  { "@type": "State", name: "Telangana" },
  { "@type": "State", name: "Andhra Pradesh" },
  { "@type": "State", name: "Kerala" },
  { "@type": "Country", name: "India" }
];

export interface CourseSeoMeta {
  slug: string;
  name: string;
  shortDesc: string;
  duration: string;
  skills: string[];
}

export const COURSE_SEO_MAP: Record<string, CourseSeoMeta> = {
  "mern-stack": {
    slug: "mern-stack",
    name: "MERN Full Stack Developer Online Course",
    shortDesc: "Master MongoDB, Express.js, React, Node.js & TypeScript with real-world capstone projects and browser Cloud IDE practice.",
    duration: "3 Months",
    skills: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "REST APIs"]
  },
  "java-fullstack": {
    slug: "java-fullstack",
    name: "Java Fullstack & Spring Boot Online Course",
    shortDesc: "Core Java, Spring Boot, Microservices, Hibernate, REST APIs, SQL & modern frontend development with live mentorship.",
    duration: "3 Months",
    skills: ["Core Java", "Spring Boot", "Microservices", "Hibernate", "SQL", "React"]
  },
  "python-fullstack": {
    slug: "python-fullstack",
    name: "Python Fullstack & Django / FastAPI Online Course",
    shortDesc: "Master Python programming, Django, FastAPI, PostgreSQL & full-stack deployment with live project code reviews.",
    duration: "3 Months",
    skills: ["Python", "Django", "FastAPI", "PostgreSQL", "REST APIs", "Git"]
  },
  "sdet": {
    slug: "sdet",
    name: "SDET & Software Automation Testing Online Course",
    shortDesc: "Learn Selenium WebDriver, Java, TestNG, Cucumber, API Automation & CI/CD test pipelines for QA engineering jobs.",
    duration: "3 Months",
    skills: ["Selenium WebDriver", "Java", "TestNG", "Cucumber", "API Testing", "CI/CD"]
  },
  "playwright": {
    slug: "playwright",
    name: "Playwright End-to-End Automation Online Course",
    shortDesc: "Modern Playwright automation testing with TypeScript, network mocking, API testing & GitHub Actions integration.",
    duration: "2 Months",
    skills: ["Playwright", "TypeScript", "End-to-End Testing", "API Automation", "GitHub Actions"]
  },
  "ai-ml": {
    slug: "ai-ml",
    name: "AI & Machine Learning Foundations Online Course",
    shortDesc: "Data science, Python, NumPy, Pandas, Scikit-learn & neural network fundamentals built with applied portfolio projects.",
    duration: "3 Months",
    skills: ["Python", "NumPy", "Pandas", "Scikit-learn", "Machine Learning", "Neural Networks"]
  }
};

/**
 * Generates targeted online-course keywords across major Tamil Nadu cities for a specific course topic.
 */
export function buildCourseKeywordsForTamilNadu(courseTitle: string): string[] {
  const lower = courseTitle.toLowerCase();
  return [
    ...ONLINE_COURSE_KEYWORDS_TN.slice(0, 14),
    `${lower} online course in tamil nadu`,
    `best ${lower} online course in coimbatore`,
    `${lower} course in chennai`,
    `${lower} training in madurai`,
    `${lower} course in trichy`,
    `${lower} training in salem erode tiruppur`,
    `${lower} course in bangalore`,
    `${lower} online training with certificate and placement`,
    `job oriented ${lower} course tamil nadu`
  ];
}

/**
 * Builds city-specific keywords for a given service base across major Tamil Nadu districts.
 */
export function buildDistrictKeywords(prefixes: string[]): string[] {
  const results: string[] = [];
  for (const prefix of prefixes) {
    for (const city of CORE_TN_CITIES) {
      results.push(`${prefix} ${city.toLowerCase()}`);
    }
  }
  return results;
}
