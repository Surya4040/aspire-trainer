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
  "online it courses in tamil nadu",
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
  "online web development course tamil nadu",
  "online artificial intelligence course tamil nadu",
  "online generative ai course tamil nadu",
  "online data science course tamil nadu",
  "online sdet automation testing course tamil nadu",
  "online playwright testing course in tamil nadu",
  "industry-oriented online coding training tamil nadu",
  "online programming practice portal india"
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
  outcomes: string[];
}

export const COURSE_SEO_MAP: Record<string, CourseSeoMeta> = {
  "java-fullstack": {
    slug: "java-fullstack",
    name: "Java Full Stack Online Course",
    shortDesc: "Core Java, OOP, JDBC, MySQL, Spring Boot, REST APIs, and Angular or React with project-based learning.",
    duration: "12 Weeks / Flexible",
    skills: ["Core Java", "OOP & JDBC", "MySQL", "Spring Boot", "REST APIs", "React / Angular"],
    outcomes: [
      "Build RESTful backend services using Java and Spring Boot",
      "Connect relational MySQL databases cleanly using JDBC and JPA",
      "Develop complete full-stack web applications with responsive UI"
    ]
  },
  "python-fullstack": {
    slug: "python-fullstack",
    name: "Python Full Stack Online Course",
    shortDesc: "Python fundamentals, problem-solving, Django/FastAPI backend services, relational databases, and frontend integration.",
    duration: "12 Weeks / Flexible",
    skills: ["Python", "Django", "FastAPI", "PostgreSQL", "REST APIs", "React"],
    outcomes: [
      "Solve programming challenges cleanly using modular Python",
      "Build database-driven web applications and APIs with Django or FastAPI",
      "Integrate frontend interfaces cleanly with backend REST APIs"
    ]
  },
  "mern-stack": {
    slug: "mern-stack",
    name: "MERN Stack Online Course",
    shortDesc: "MongoDB, Express.js, React, Node.js, and TypeScript with practical coding sessions and web projects.",
    duration: "12 Weeks / Flexible",
    skills: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "REST APIs"],
    outcomes: [
      "Build interactive modern UIs using React component architecture",
      "Implement backend REST APIs cleanly with Node.js and Express",
      "Design flexible schemas and CRUD workflows with MongoDB"
    ]
  },
  "web-development": {
    slug: "web-development",
    name: "Web Development Online Course",
    shortDesc: "HTML5, CSS3, JavaScript, React and responsive website design through practical project labs.",
    duration: "8 Weeks / Flexible",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design", "Git"],
    outcomes: [
      "Craft mobile-first responsive web layouts with clean CSS",
      "Build dynamic DOM applications and React components",
      "Structure and deploy multi-page modern web projects"
    ]
  },
  "artificial-intelligence": {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence Online Course",
    shortDesc: "AI fundamentals, machine learning introduction, AI applications and practical AI tools.",
    duration: "10 Weeks / Flexible",
    skills: ["AI Fundamentals", "Python", "Machine Learning Intro", "Applied AI Tools"],
    outcomes: [
      "Understand core AI concepts and classical machine learning pipelines",
      "Work cleanly with datasets using Python libraries",
      "Apply practical AI tools in structured technical projects"
    ]
  },
  "generative-ai": {
    slug: "generative-ai",
    name: "Generative AI Online Course",
    shortDesc: "Generative AI concepts, large language models (LLMs), prompt engineering, and AI productivity tools.",
    duration: "6-8 Weeks / Flexible",
    skills: ["Generative AI", "Large Language Models", "Prompt Engineering", "AI Productivity Tools"],
    outcomes: [
      "Apply structured prompt engineering patterns for reliable outputs",
      "Understand LLM mechanics and practical enterprise productivity use cases",
      "Build functional GenAI-assisted utility workflows"
    ]
  },
  "data-science": {
    slug: "data-science",
    name: "Data Science Online Course",
    shortDesc: "Python analytics, NumPy, Pandas, data visualization, foundational statistics, and ML workflows.",
    duration: "12 Weeks / Flexible",
    skills: ["Python", "NumPy", "Pandas", "Data Visualization", "Machine Learning"],
    outcomes: [
      "Clean, analyze, and transform datasets effectively in Python",
      "Communicate patterns clearly with visual analytics dashboards",
      "Build foundational predictive machine learning models"
    ]
  },
  "sdet": {
    slug: "sdet",
    name: "SDET & Software Automation Testing Online Course",
    shortDesc: "Selenium WebDriver, Java, TestNG, Cucumber, API Automation and modern QA workflows.",
    duration: "10-12 Weeks",
    skills: ["Selenium WebDriver", "Java", "TestNG", "Cucumber", "API Testing"],
    outcomes: [
      "Automate web application regression workflows cleanly with Selenium",
      "Build reusable test frameworks with TestNG and Page Object patterns",
      "Verify REST API payloads and response structures programmatically"
    ]
  },
  "playwright": {
    slug: "playwright",
    name: "Playwright End-to-End Automation Online Course",
    shortDesc: "Modern Playwright test automation with TypeScript, network interception, and API validation.",
    duration: "8 Weeks",
    skills: ["Playwright", "TypeScript", "End-to-End Testing", "API Automation"],
    outcomes: [
      "Write fast, reliable browser tests using auto-waiting locators",
      "Automate UI and REST API assertions side-by-side in TypeScript",
      "Debug failing test traces effectively"
    ]
  },
  "ai-ml": {
    slug: "ai-ml",
    name: "AI & Machine Learning Foundations Online Course",
    shortDesc: "Data science, Python, NumPy, Pandas, Scikit-learn and neural network foundations with hands-on labs.",
    duration: "12 Weeks",
    skills: ["Python", "NumPy", "Pandas", "Scikit-learn", "Machine Learning"],
    outcomes: [
      "Implement foundational supervised and unsupervised ML algorithms",
      "Prepare structured training and validation datasets in Python",
      "Explore applied AI engineering project workflows"
    ]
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
    `${lower} online course in coimbatore`,
    `${lower} course in chennai`,
    `${lower} training in madurai`,
    `${lower} course in trichy`,
    `${lower} training in salem erode tiruppur`,
    `${lower} course in bangalore`,
    `practical ${lower} training tamil nadu`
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
