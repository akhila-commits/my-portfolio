// src/data/portfolioData.ts
// Single source of truth for all portfolio content.

export type IconKey =
  | "chart" | "table" | "cog" | "database" | "code" | "coffee" | "globe" | "file-code"
  | "palette" | "braces" | "shield" | "workspace" | "word" | "slides" | "users" | "brain"
  | "wallet" | "folder" | "headset" | "crown" | "clock" | "shuffle" | "eye" | "terminal" | "puzzle" | "message";

export interface ExperienceItem {
  id: string; role: string; org: string; orgNote?: string; period: string; current?: boolean; bullets: string[];
}
export interface EducationItem {
  id: string; title: string; institution: string; period: string; bullets: string[];
}
export interface SkillItem { name: string; icon: IconKey; level?: string }
export interface SkillCategory { id: string; label: string; description: string; skills: SkillItem[] }
export interface ProjectItem {
  id: string; title: string; summary: string; tech: string[]; liveUrl?: string; repoUrl: string; featured?: boolean;
  highlights: string[];
}
export interface Qualification { title: string; institution: string; detail?: string }
export interface ReferenceItem { name: string; title: string; organization: string; phone: string; phoneHref: string }

export const portfolio = {
  profile: {
    fullName: "Mahabaduge Akhila Kaushal Fernando",
    displayName: "Akhila Fernando",
    initials: "AF",
    headline: "Data Science Undergraduate | Data Analyst | Founder at MarkTech",
    roles: ["Data Science Undergraduate", "Data Analyst", "Founder at MarkTech"],
    location: "Kuda Payagala, Kalutara, Sri Lanka",
    summary:
      "Motivated and detail-oriented Data Science undergraduate with practical experience in finance, insurance operations, and data analytics. Currently employed as an Assistant Data Analyst at HelaGo, a local ride-hailing company in Sri Lanka, and Founder of MarkTech (https://mark-tech.dev), while pursuing a Bachelor of Science Honours in Information Technology, specialized in Data Science, on a part-time basis. Skilled in programming fundamentals, data analysis, problem-solving, customer service, data management, and business operations, with strong communication, leadership, and teamwork abilities.",
    shortSummary:
      "Data Science undergraduate and Assistant Data Analyst at HelaGo, building data-driven solutions and running MarkTech, a digital, web and data solutions company.",
    image: "/assets/images/profile.jpg", // optional; fall back to initials avatar if file is missing
    cvPath: "/assets/cv/Akhila_Fernando_CV.pdf",
  },

  links: {
    marktech: "https://mark-tech.dev",
    github: "https://github.com/akhila-commits",
  },

  contact: {
    email: "akhilafernando19@gmail.com",
    phoneDisplay: "+94 70 345 5957",
    phoneRaw: "0703455957",
    phoneHref: "tel:+94703455957",
    location: "Kuda Payagala, Kalutara, Sri Lanka",
    marktechDisplay: "mark-tech.dev",
    githubDisplay: "github.com/akhila-commits",
  },

  ventures: [
    {
      id: "marktech",
      name: "MarkTech",
      role: "Founder",
      url: "https://mark-tech.dev",
      displayUrl: "mark-tech.dev",
      description:
        "My company, delivering digital, web and data solutions for growing businesses, designed, developed and deployed end-to-end.",
      tags: ["Web Solutions", "Data Solutions", "Digital Presence"],
    },
  ],

  experience: [
    {
      id: "helago",
      role: "Assistant Data Analyst",
      org: "HelaGo (Pvt) Ltd",
      orgNote: "Ride-Hailing Company, Sri Lanka",
      period: "Aug 2026 – Present",
      current: true,
      bullets: [
        "Worked with large datasets of ride details to support data-driven decision-making.",
        "Analyzed ride data to support pricing and price allocation strategies.",
        "Built and maintained interactive dashboards and reports using Power BI.",
        "Used Microsoft Excel for data cleaning, analysis, and reporting.",
        "Developed automations to streamline recurring data processing tasks.",
        "Collaborated with cross-functional teams to translate data insights into business decisions.",
      ],
    },
    {
      id: "aia",
      role: "Finance Trainee / Finance Assistant",
      org: "AIA Insurance Sri Lanka",
      period: "Aug 2025 – Jul 2026",
      bullets: [
        "Processed insurance policy payments and premium collections.",
        "Maintained financial records and payment documentation.",
        "Handled customer payment-related inquiries and coordinated with internal departments to resolve payment issues.",
        "Operated insurance management systems including IL.",
        "Verified policy information and transaction accuracy while ensuring compliance with company procedures and financial controls.",
        "Supported finance and administration teams with daily operations, data entry, and record management.",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: "sliit",
      title: "BSc (Hons) in Information Technology, Specialized in Data Science",
      institution: "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "Expected 2028",
      bullets: ["First Year successfully completed; currently reading for the remaining three years on a part-time basis."],
    },
    {
      id: "al",
      title: "G.C.E. Advanced Level (Science Stream)",
      institution: "Holy Cross College, Kalutara",
      period: "",
      bullets: ["Combined Mathematics: C | Chemistry: C | Physics: S | General English: A"],
    },
    {
      id: "ol",
      title: "G.C.E. Ordinary Level",
      institution: "Holy Cross College, Kalutara",
      period: "",
      bullets: ["8 A's (Mathematics, Science, English, Sinhala, History, Commerce, Information Technology, Catholicism) | 1 B (Music)"],
    },
  ] as EducationItem[],

  qualifications: [
    { title: "Diploma in Information Technology", institution: "ESOFT Metro Campus" },
    { title: "Diploma in English", institution: "ESOFT Metro Campus" },
    {
      title: "Residential English Programme (Levels I–IV)",
      institution: "Joseph Vaz Institute for Higher Education and Vocational Training",
      detail: "531 Guided Learning Hours, 174 Practical English Hours",
    },
    { title: "Written and Spoken English (Grades I–VI)", institution: "Institute of Western Music and Speech (IWMS)" },
    { title: "Leadership Training Programme", institution: "Subodhi Institute of Integral Education" },
  ] as Qualification[],

  skillCategories: [
    {
      id: "data",
      label: "Data & Analytics",
      description: "Turning raw data into dashboards, reports and decisions.",
      skills: [
        { name: "Power BI", icon: "chart" },
        { name: "Microsoft Excel (Advanced)", icon: "table" },
        { name: "Data Automation Tools", icon: "cog" },
        { name: "Data Analysis", icon: "brain" },
        { name: "Database Concepts", icon: "database" },
      ],
    },
    {
      id: "programming",
      label: "Programming Languages",
      description: "Core languages for analysis and software development.",
      skills: [
        { name: "Python", icon: "code" },
        { name: "Java", icon: "coffee" },
        { name: "SQL (Basic)", icon: "database" },
      ],
    },
    {
      id: "web",
      label: "Web Technologies",
      description: "Building and deploying modern web presences.",
      skills: [
        { name: "HTML", icon: "globe" },
        { name: "CSS", icon: "palette" },
        { name: "JavaScript", icon: "braces" },
      ],
    },
    {
      id: "tools",
      label: "Software & Enterprise Tools",
      description: "Day-to-day productivity and enterprise systems.",
      skills: [
        { name: "Insurance Management Systems (IL)", icon: "shield" },
        { name: "Google Workspace", icon: "workspace" },
        { name: "Microsoft Word", icon: "word" },
        { name: "Microsoft PowerPoint", icon: "slides" },
      ],
    },
    {
      id: "core",
      label: "Core Competencies",
      description: "The professional foundation behind the technical work.",
      skills: [
        { name: "Software Development", icon: "terminal" },
        { name: "Programming Fundamentals", icon: "code" },
        { name: "Problem Solving", icon: "puzzle" },
        { name: "Analytical Thinking", icon: "brain" },
        { name: "Financial Operations", icon: "wallet" },
        { name: "Documentation Management", icon: "folder" },
        { name: "Customer Service", icon: "headset" },
        { name: "Leadership", icon: "crown" },
        { name: "Team Collaboration", icon: "users" },
        { name: "Communication", icon: "message" },
        { name: "Time Management", icon: "clock" },
        { name: "Adaptability", icon: "shuffle" },
        { name: "Attention to Detail", icon: "eye" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "marktech-platform",
      title: "MarkTech Official Platform (mark-tech.dev)",
      summary: "Designed, developed, and deployed my company web presence showcasing digital, web, and data solutions.",
      tech: ["HTML", "CSS", "JavaScript", "Web Design", "Deployment"],
      liveUrl: "https://mark-tech.dev",
      repoUrl: "https://github.com/akhila-commits",
      featured: true,
      highlights: [
        "End-to-end ownership: design, development and deployment.",
        "Showcases the digital, web and data solutions offered by MarkTech.",
        "Live at https://mark-tech.dev.",
      ],
    },
    {
      id: "task-tracker",
      title: "Employee Task Tracker Web Application",
      summary:
        "Designed and built a web system to assign, monitor, and track employee tasks with structured task management workflows and real-time progress tracking functionality.",
      tech: ["Web App", "JavaScript", "Task Management", "Progress Tracking"],
      repoUrl: "https://github.com/akhila-commits",
      highlights: [
        "Assign tasks to employees and monitor their status.",
        "Structured task management workflows.",
        "Real-time progress tracking.",
      ],
    },
    {
      id: "billing-calculator",
      title: "Business Billing Calculator",
      summary:
        "Developed an automated billing solution for a distribution business that calculates totals dynamically based on varying packaging structures, improving billing accuracy and operational efficiency.",
      tech: ["Automation", "Business Logic", "Billing"],
      repoUrl: "https://github.com/akhila-commits",
      highlights: [
        "Dynamic totals based on varying packaging structures.",
        "Improved billing accuracy.",
        "Improved operational efficiency for a distribution business.",
      ],
    },
    {
      id: "university-projects",
      title: "University Software Development Projects",
      summary:
        "Built multiple software engineering and programming applications applying Object-Oriented Programming (OOP) principles and clean software design patterns.",
      tech: ["Java", "OOP", "Design Patterns", "Software Engineering"],
      repoUrl: "https://github.com/akhila-commits",
      highlights: [
        "Multiple applications built during the SLIIT degree programme.",
        "Applied OOP principles and clean software design patterns.",
      ],
    },
  ] as ProjectItem[],

  leadership: [
    "School Prefect for Four Years (Holy Cross College, Kalutara)",
    "Head Prefect of St. Mary's Sunday School (2020)",
    "Member of School English Medium Compering Team & English Literary Union",
    "Member of School Choir & School Brass Band",
    "Basketball Player & Chess Player",
  ],

  achievements: [
    "Successfully completed Year 1 of BSc (Hons) in IT (Specialized in Data Science) at SLIIT while working in corporate finance and tech roles.",
    "Earned 8 A grades in the G.C.E. Ordinary Level Examination.",
    "Completed dual Diplomas in Information Technology and English alongside intensive residential leadership and communication programs.",
  ],

  // Quick metrics for the bento grid (all derived from the facts above)
  metrics: [
    { label: "A Grades at G.C.E. O/L", value: "8", suffix: "" },
    { label: "Guided Learning Hours (Residential English)", value: "531", suffix: "" },
    { label: "Professional Diplomas (IT & English)", value: "2", suffix: "" },
    { label: "Years as School Prefect", value: "4", suffix: "" },
    { label: "BSc Degree Expected", value: "2028", suffix: "" },
  ],

  references: [
    {
      name: "T. Dhanika Kaushalya Perera",
      title: "Founder / CEO",
      organization: "Bhasha Lanka (Pvt) Ltd",
      phone: "0774919139",
      phoneHref: "tel:+94774919139",
    },
    {
      name: "Dhammika Prabhath Perera",
      title: "Asst. Production Manager (Electrical & Electronics)",
      organization: "Colombo Dockyard PLC",
      phone: "0776696912",
      phoneHref: "tel:+94776696912",
    },
  ] as ReferenceItem[],

  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "credentials", label: "Credentials" },
    { id: "contact", label: "Contact" },
  ],
};

export type Portfolio = typeof portfolio;
