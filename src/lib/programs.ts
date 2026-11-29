export interface CollegeTrainingProgram {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  format: string;
}

export const COLLEGE_TRAINING_PROGRAMS: CollegeTrainingProgram[] = [
  {
    id: "java-full-stack",
    title: "Java Full Stack Development",
    description:
      "Core Java, OOP, JDBC, MySQL, Spring Boot, REST APIs, Angular or React, and full-stack project development.",
    technologies: ["Core Java", "OOP & JDBC", "MySQL", "Spring Boot", "REST APIs", "React / Angular"],
    format: "30-Hr / 40-Hr / Semester / Project-Based",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "AI fundamentals, machine learning introduction, AI applications and practical AI tools.",
    technologies: ["AI Fundamentals", "Python", "Machine Learning Intro", "Applied AI Tools"],
    format: "Workshops / 30-Hr / Intensive Training",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    description:
      "Generative AI concepts, large language models, prompt engineering, AI productivity tools and practical applications.",
    technologies: ["GenAI Concepts", "Large Language Models", "Prompt Engineering", "AI Productivity"],
    format: "1-Day / 3-Day / 5-Day Workshops & Labs",
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "HTML, CSS, JavaScript, React and responsive website development.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design"],
    format: "3-Day / 5-Day / 30-Hr / Project-Based",
  },
  {
    id: "python-programming",
    title: "Python Programming",
    description:
      "Python fundamentals, problem-solving, automation and mini projects.",
    technologies: ["Python Fundamentals", "Problem Solving", "Automation", "Mini Projects"],
    format: "Workshop / 30-Hr / 40-Hr / Semester",
  },
];

export const TRAINING_FORMATS: { title: string; scope: string }[] = [
  {
    title: "One-day technical workshop",
    scope: "Focused seminar + hands-on coding demonstration for department events and orientations.",
  },
  {
    title: "Three-day workshop",
    scope: "Structured foundational sprint covering core concepts, live coding, and guided lab tasks.",
  },
  {
    title: "Five-day intensive training",
    scope: "Deep practical bootcamp taking students from core fundamentals through mini-project builds.",
  },
  {
    title: "30-hour training program",
    scope: "Credit-aligned skill module combining lectures, lab practice, and technical assessments.",
  },
  {
    title: "40-hour training program",
    scope: "Extended full-stack or emerging-tech skill development module with project evaluation.",
  },
  {
    title: "Semester-based training",
    scope: "Weekly scheduled academic integration mapped alongside department semester timetables.",
  },
  {
    title: "Project-based training",
    scope: "End-to-end capstone implementation guiding student teams from architecture to live demo.",
  },
];

export const WHY_CHOOSE_FEATURES: { title: string; description: string }[] = [
  {
    title: "Practical hands-on training",
    description:
      "Students write, debug, and run real code during every lab session instead of passively watching slides.",
  },
  {
    title: "Industry-oriented curriculum",
    description:
      "Training modules align directly with modern frameworks, clean coding workflows, and workplace engineering expectations.",
  },
  {
    title: "Live coding sessions",
    description:
      "Instructors build applications step-by-step live in front of students so concepts translate into practical clarity.",
  },
  {
    title: "Real-time assignments",
    description:
      "Structured coding tasks and daily checkpoints help faculty and students track steady technical progress.",
  },
  {
    title: "Project-based learning",
    description:
      "Learners apply full-stack, Python, Web, or AI tools to functional mini-projects and portfolio capstones.",
  },
  {
    title: "Emerging technology education",
    description:
      "Hands-on exposure to Artificial Intelligence, Generative AI, LLMs, Prompt Engineering, and modern stacks.",
  },
  {
    title: "Flexible training schedules",
    description:
      "Programs adapt smoothly to college academic calendars—semester hours, intensive weeks, or short-term workshops.",
  },
  {
    title: "Customized programs for institutions",
    description:
      "Final syllabus, depth, batch size, and online or offline delivery are customized for each institution's objectives.",
  },
];

export interface OnlineCourseProgram {
  title: string;
  description: string;
  slug: string;
  duration: string;
  modules: number;
  format: string;
  category: "fullstack" | "web" | "ai-data" | "testing";
  tags: string[];
  outcomes: string[];
}

export const ONLINE_COURSES_CATALOG: OnlineCourseProgram[] = [
  {
    title: "Java Full Stack",
    description:
      "Master Core Java, OOP, JDBC, MySQL, Spring Boot, REST APIs, and Angular or React through live project builds.",
    slug: "java-fullstack",
    duration: "12 Weeks / Flexible",
    modules: 14,
    format: "Live Online + Practice Labs",
    category: "fullstack",
    tags: ["Core Java", "Spring Boot", "MySQL", "React / Angular"],
    outcomes: [
      "Build RESTful backend services using Java and Spring Boot",
      "Connect relational MySQL databases cleanly using JDBC & JPA",
      "Develop complete full-stack web applications with responsive frontend UI",
    ],
  },
  {
    title: "Python Full Stack",
    description:
      "Comprehensive online program covering Python fundamentals, Django/FastAPI backend services, relational databases, and frontend integration.",
    slug: "python-fullstack",
    duration: "12 Weeks / Flexible",
    modules: 14,
    format: "Live Online + Practice Labs",
    category: "fullstack",
    tags: ["Python", "Django / FastAPI", "PostgreSQL", "React"],
    outcomes: [
      "Solve programming challenges and automate workflows with clean Python",
      "Design database-backed web applications and REST APIs using Django/FastAPI",
      "Deploy complete full-stack projects with structured code reviews",
    ],
  },
  {
    title: "MERN Stack",
    description:
      "Full-stack JavaScript engineering with MongoDB, Express.js, React, and Node.js focused on hands-on coding.",
    slug: "mern-stack",
    duration: "12 Weeks / Flexible",
    modules: 12,
    format: "Live Online + Practice Labs",
    category: "fullstack",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    outcomes: [
      "Architect interactive single-page and component-driven interfaces with React",
      "Implement secure backend APIs and authentication in Node.js & Express",
      "Model NoSQL collections in MongoDB for real web applications",
    ],
  },
  {
    title: "Web Development",
    description:
      "Learn modern frontend and responsive web development using HTML5, CSS3, JavaScript, and React from scratch.",
    slug: "web-development",
    duration: "8 Weeks / Flexible",
    modules: 10,
    format: "Live Online + Practice Labs",
    category: "web",
    tags: ["HTML5", "CSS3", "JavaScript", "React"],
    outcomes: [
      "Create responsive layouts across mobile, tablet, and desktop screens",
      "Build dynamic DOM & React components cleanly with JavaScript",
      "Publish structured portfolio and business websites online",
    ],
  },
  {
    title: "Artificial Intelligence",
    description:
      "Foundational Artificial Intelligence track introducing machine learning algorithms, applied Python tools, and real use cases.",
    slug: "artificial-intelligence",
    duration: "10 Weeks / Flexible",
    modules: 12,
    format: "Live Online + Guided Labs",
    category: "ai-data",
    tags: ["AI Fundamentals", "Python", "Machine Learning", "Applied AI"],
    outcomes: [
      "Understand supervised, unsupervised, and applied AI concepts clearly",
      "Preprocess datasets and build predictive machine learning workflows",
      "Integrate practical AI tools into problem-solving projects",
    ],
  },
  {
    title: "Generative AI",
    description:
      "Explore Generative AI architectures, Large Language Models (LLMs), prompt engineering techniques, and productivity workflows.",
    slug: "generative-ai",
    duration: "6–8 Weeks / Flexible",
    modules: 8,
    format: "Live Online + Practical Labs",
    category: "ai-data",
    tags: ["Generative AI", "LLMs", "Prompt Engineering", "AI Tools"],
    outcomes: [
      "Design structured prompts and reasoning workflows for LLMs",
      "Apply Generative AI productivity tools in software and research tasks",
      "Build practical GenAI-powered utility mini-projects",
    ],
  },
  {
    title: "Data Science",
    description:
      "Practical Data Science track covering Python analytics, data cleaning, exploratory visualization, statistics, and ML modeling.",
    slug: "data-science",
    duration: "12 Weeks / Flexible",
    modules: 14,
    format: "Live Online + Guided Labs",
    category: "ai-data",
    tags: ["Python", "Pandas & NumPy", "Data Visualization", "Machine Learning"],
    outcomes: [
      "Clean, analyze, and visualize real-world datasets using Python and Pandas",
      "Apply foundational statistics and data storytelling techniques",
      "Build and evaluate introductory machine learning models",
    ],
  },
  {
    title: "SDET & Automation Testing",
    description:
      "Hands-on QA test automation with Selenium WebDriver, TestNG, Cucumber, API testing, and structured test frameworks.",
    slug: "sdet",
    duration: "10–12 Weeks",
    modules: 10,
    format: "Live Online + Practice Labs",
    category: "testing",
    tags: ["Selenium", "Java", "API Testing", "QA Automation"],
    outcomes: [
      "Write maintainable UI automation scripts with Selenium and TestNG",
      "Verify backend REST services with automated API testing workflows",
      "Integrate automated test suites into continuous delivery runs",
    ],
  },
  {
    title: "Playwright Automation",
    description:
      "Modern end-to-end browser and API test automation using Playwright and TypeScript.",
    slug: "playwright",
    duration: "8 Weeks",
    modules: 8,
    format: "Live Online + Practice Labs",
    category: "testing",
    tags: ["Playwright", "TypeScript", "Modern QA"],
    outcomes: [
      "Author reliable parallel browser tests using Playwright locators",
      "Debug traces cleanly and combine UI + API verification in one suite",
      "Execute automated end-to-end runs in CI pipelines",
    ],
  },
];
