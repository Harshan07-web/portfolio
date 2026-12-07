// Verified personal profile, resume, project, and coding stats data for HarshanOS.
// Single source of truth shared across Desktop, MobileOS, Resume, and Terminal.

export const PROFILE = {
  name: "Harshan B",
  shortName: "Harshan",
  handle: "Harshan07-web",
  leetcodeHandle: "Harshan__7",
  role: "Data Engineering, Backend & Applied AI/ML",
  tagline: "CS Undergraduate (AI & ML) '27 · Backend, ETL & Applied ML",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 6369598381",
  email: "bharshan17@gmail.com",
  github: "https://github.com/Harshan07-web",
  linkedin: "https://www.linkedin.com/in/harshan07-/",
  leetcode: "https://leetcode.com/u/Harshan__7/",
  neetcodeRepo: "https://github.com/Harshan07-web/neetcode-submissions-p0yk4bjp",
  resumeFileName: "Harshan_B_Resume.pdf",
  summary:
    "Computer Science undergraduate (AI & ML), graduating 2027, building backend automations, API integrations, and data dashboards using Python, FastAPI, React, and MySQL. Experienced in ETL pipelines, scheduled workflows, and CI/CD with GitHub Actions, alongside RAG, LangChain, and MCP workflows.",
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: "01. Core Stack",
    body: "Python, SQL, Java, FastAPI, React, and MySQL — turning messy external data sources into structured relational stores, APIs, and responsive interfaces.",
  },
  {
    title: "02. Current Focus",
    body: "Building ETL pipelines, automated GitHub Actions data workflows, vulnerability intelligence aggregation, and ML decision-evaluation systems.",
  },
  {
    title: "03. Recent Shipments",
    body: "Shipped FutHommie (live on Vercel + Railway), Counterfactual Football Intelligence using StatsBomb 360° frames, Rx-Block traceability, and an early-stage Vulnerability Intelligence Platform.",
  },
];

export const CORE_TAGS = [
  "Python",
  "SQL",
  "Java",
  "FastAPI",
  "React",
  "MySQL",
  "PySpark",
  "Docker",
  "AWS",
  "LangChain",
  "RAG",
  "GitHub Actions",
];

export const SKILLS_GROUPS = [
  {
    category: "Programming Languages",
    items: ["Python", "SQL", "Java"],
  },
  {
    category: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Relational Database Design"],
  },
  {
    category: "Backend & Web",
    items: ["FastAPI", "REST APIs", "Django", "Spring", "Node.js", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Data & ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "PySpark", "Databricks", "ETL Pipelines", "Computer Vision"],
  },
  {
    category: "AI & LLM",
    items: ["LangChain", "RAG", "Prompt Engineering", "MCP"],
  },
  {
    category: "Databases, Cloud & Tooling",
    items: ["MySQL", "PostgreSQL", "Docker", "Git", "GitHub Actions", "AWS (S3, Lambda, IAM)", "Railway", "Vercel"],
  },
];

export const EXPERIENCE = [
  {
    role: "AI Extract Division Intern",
    company: "Sutherland",
    period: "Jun 2025 – Jul 2025",
    location: "Chennai",
    bullets: [
      "Studied and documented RAG pipelines and LangChain architecture for enterprise AI use cases.",
      "Evaluated real-world AI products and tools and applied prompt-engineering techniques to build and test generative AI workflows.",
    ],
    stack: ["LangChain", "RAG", "Gemini", "Prompt Engineering", "Python"],
  },
];

export const EDUCATION = [
  {
    institution: "Jerusalem College of Engineering",
    degree: "B.E. Computer Science & Engineering (AI & ML)",
    score: "CGPA 8.57 (through Sem 6)",
    period: "Graduating April 2027",
  },
  {
    institution: "Lalaji Memorial Omega International School",
    degree: "Senior Secondary (CBSE)",
    score: "83%",
    period: "May 2023",
  },
  {
    institution: "Lalaji Memorial Omega International School",
    degree: "High School (CBSE)",
    score: "92%",
    period: "May 2021",
  },
];

export const AWARDS_AND_LEADERSHIP = [
  {
    title: "Semester 1 (2024) Topper",
    org: "Jerusalem College of Engineering",
    detail: "Ranked first in academic performance during Semester 1.",
  },
  {
    title: "President",
    org: "Code Mavericks — AIML Coding Club",
    detail: "Leading club initiatives, technical sessions, and college coding events (Member in 1st yr, President in 4th yr).",
  },
  {
    title: "Executive Member",
    org: "Association of AIML",
    detail: "Coordinated a national-level technical symposium and community coding events (3rd yr).",
  },
  {
    title: "Campus Volunteering & Coordination",
    org: "Jerusalem College of Engineering",
    detail: "Coordinated technical events and volunteered across department and college-wide initiatives.",
  },
];

export const CERTIFICATES = [
  { title: "ML Fundamentals", issuer: "LinkedIn Learning" },
  { title: "AI Fundamentals", issuer: "LinkedIn Learning" },
  { title: "AI Fundamentals", issuer: "IBM" },
  { title: "Intro to Databricks", issuer: "DataCamp" },
];

export const HACKATHONS = [
  { name: "HackFusion", org: "Chennai Institute of Technology (CIT)", year: "2026", status: "Participant" },
  { name: "iterXY '26", org: "St. Joseph's College of Engineering", year: "2026", status: "Participant" },
  { name: "Smart Motion Hackathon", org: "Chennai Institute of Technology (CIT)", year: "2025", status: "Participant" },
  { name: "Google Solution Challenge", org: "Google Developer Groups", year: "2025", status: "Participant" },
];

export const LEETCODE_STATS = {
  username: "Harshan__7",
  profileUrl: "https://leetcode.com/u/Harshan__7/",
  neetcodeUrl: "https://github.com/Harshan07-web/neetcode-submissions-p0yk4bjp",
  totalSolved: 234,
  easy: 153,
  medium: 75,
  hard: 6,
  totalSubmissions: 321,
  activeDays: 102,
  streak: 9,
  ranking: "735,760",
  recentSolved: [
    { title: "N-th Tribonacci Number", slug: "n-th-tribonacci-number", topic: "Dynamic Programming" },
    { title: "Climbing Stairs", slug: "climbing-stairs", topic: "Dynamic Programming" },
    { title: "Number of Atoms", slug: "number-of-atoms", topic: "Stack & Parsing" },
    { title: "Next Greater Element II", slug: "next-greater-element-ii", topic: "Monotonic Stack" },
    { title: "Daily Temperatures", slug: "daily-temperatures", topic: "Monotonic Stack" },
    { title: "Largest Rectangle in Histogram", slug: "largest-rectangle-in-histogram", topic: "Monotonic Stack" },
    { title: "Merge Intervals", slug: "merge-intervals", topic: "Intervals & Sorting" },
    { title: "Capacity To Ship Packages Within D Days", slug: "capacity-to-ship-packages-within-d-days", topic: "Binary Search" },
    { title: "Koko Eating Bananas", slug: "koko-eating-bananas", topic: "Binary Search" },
    { title: "Reorder List", slug: "reorder-list", topic: "Linked List" },
  ],
};

export const RECYCLE_BIN_FILES = [
  {
    id: "sih",
    name: "sih_25_finale_pitch.pdf",
    kind: "doc",
    size: "12 MB",
    previewTitle: "SIH '25 Pitch Archive",
    preview: [
      "Status: Archived after iterative architecture rewrites.",
      "Lesson learned: Keep scope tight, demo the real pipeline live, and never trust Wi-Fi on stage without a local fallback.",
    ],
  },
  {
    id: "organizer",
    name: "messy_folder_organizer.py",
    kind: "code",
    size: "4 KB",
    previewTitle: "messy_folder_organizer.py",
    preview: [
      "import shutil, pathlib",
      "",
      "DOWNLOADS = pathlib.Path.home() / 'Downloads'",
      "# Before: 412 unnamed PDFs and datasets.",
      "# After: Still 412 files, just sorted into /misc_later.",
    ],
  },
  {
    id: "house",
    name: "house_md_diagnoses_list.txt",
    kind: "note",
    size: "82 KB",
    previewTitle: "Differential Diagnosis Log",
    preview: [
      "01. Autoimmune? -> Check labs again.",
      "02. Sarcoidosis? -> Always on the whiteboard.",
      "03. Lupus? -> It's never lupus. (Except Season 4, Episode 8.)",
      "04. Production bug at 2 AM? -> Check the cache key first.",
    ],
  },
];
