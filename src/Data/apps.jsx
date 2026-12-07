// Central app registry + project data for HarshanOS.
import { PROFILE } from "./profile";

export const GITHUB_URL = PROFILE.github;
export const EMAIL = PROFILE.email;
export const LINKEDIN_URL = PROFILE.linkedin;
export const LEETCODE_URL = PROFILE.leetcode;

// --- Personal projects -----------------------------------------------------
export const projects = [
  {
    name: "Counterfactual Football Intelligence",
    category: "AI / ML",
    period: "Sep 2026",
    featured: true,
    stack: ["Python", "StatsBomb 360", "Scikit-learn", "FastAPI", "React"],
    desc: "Engineered an AI/ML pipeline using StatsBomb event data and 360-degree freeze frames to reconstruct match sequences, build spatial-temporal features, and compare players' actual decisions against counterfactual passes, carries, and shots.",
    highlights: [
      "Matches event.id to event_uuid across freeze-frame snapshots for spatial context.",
      "Estimates decision value and ranks plausible alternative on-ball actions.",
    ],
    link: "https://github.com/Harshan07-web/counterfactual_football_intelligence",
  },
  {
    name: "FutHommie",
    category: "Data & Pipelines",
    period: "May – Jul 2026",
    featured: true,
    stack: ["Python", "FastAPI", "MySQL", "SQLAlchemy", "React", "GitHub Actions"],
    desc: "End-to-end football data platform covering Europe's Top 5 leagues. Extracts raw match JSON from API-Football, shapes datasets with Pandas, loads into MySQL via SQLAlchemy, and refreshes on schedule via GitHub Actions.",
    highlights: [
      "Deployed FastAPI backend on Railway and React frontend on Vercel.",
      "Automated ETL refreshes and test runs with GitHub Actions.",
    ],
    link: "https://github.com/Harshan07-web/FutHommie",
    homepage: "https://futhommie.vercel.app/",
  },
  {
    name: "Rx-Block",
    category: "Systems & Web3",
    period: "Apr – Jun 2026",
    featured: true,
    stack: ["Python", "FastAPI", "Solidity", "Ganache", "Remix IDE", "MySQL"],
    desc: "Hybrid on-chain/off-chain pharmaceutical traceability prototype tracking medicine batches and individual strips across manufacturer, distributor, pharmacy, and consumer checkpoints.",
    highlights: [
      "Combines smart-contract state verification with FastAPI + relational storage.",
      "Tested local blockchain transactions via Ganache and contracts in Remix IDE.",
    ],
    link: "https://github.com/Harshan07-web/Rx-Block",
  },
  {
    name: "Centralized Vulnerability Platform",
    category: "Data & Pipelines",
    period: "Nov 2026 · In Progress",
    featured: true,
    stack: ["Python", "NVD / CVE", "CISA KEV", "EPSS", "OSV", "Django / PostgreSQL"],
    desc: "Vulnerability intelligence aggregator exploring ingestion, validation, deduplication, and enrichment of security advisories from NVD, CISA KEV, FIRST EPSS, and OSV into a centralized schema.",
    highlights: [
      "Separates source collectors from backend API and dashboard layers.",
      "Preserves original advisory attribution while deduplicating CVE updates.",
    ],
    link: "https://github.com/Harshan07-web/centralized_vulnerability_platform",
  },
  {
    name: "API Benchmarking Suite",
    category: "Systems & Web3",
    period: "Sep 2026",
    stack: ["FastAPI", "React", "JavaScript", "Load Testing"],
    desc: "Full-stack platform for configuring request volume, concurrency, and duration workloads against REST APIs and inspecting latency, throughput, and error rates.",
    link: "https://github.com/Harshan07-web/api_benchmarking_suite",
  },
  {
    name: "Data Quality Observatory",
    category: "Data & Pipelines",
    period: "Jul 2026",
    stack: ["Python", "Pandas", "Data Profiling"],
    desc: "Dataset profiling engine that flags missing values, duplicates, schema drift, type mismatches, and distribution outliers while computing an aggregate Data Health Score.",
    link: "https://github.com/Harshan07-web/Data_quality_observatory",
  },
  {
    name: "Football Simulation",
    category: "AI / ML",
    period: "Sep 2026",
    stack: ["Python", "Reinforcement Learning"],
    desc: "Reinforcement-learning match simulator exploring tactical positioning and decision policies through simulated play.",
    link: "https://github.com/Harshan07-web/football_simulation",
  },
  {
    name: "AI Math Tutor",
    category: "AI / ML",
    period: "Jan 2026",
    stack: ["Python", "Gemini", "SymPy"],
    desc: "Symbolic + LLM math solver combining SymPy verification with step-by-step Gemini explanations to clarify intermediate reasoning.",
    link: "https://github.com/Harshan07-web/AI-Math-Tutor",
  },
  {
    name: "Agreement Reader",
    category: "AI / ML",
    period: "Jul 2026",
    stack: ["Python", "LangChain", "Gemini 1.5 Flash"],
    desc: "Document parser built with LangChain and Gemini 1.5 Flash to summarize clauses and extract structured obligations from agreements.",
    link: "https://github.com/Harshan07-web/Agreement-reader",
  },
  {
    name: "LangChain + Gemini Playground",
    category: "AI / ML",
    period: "Aug 2025",
    stack: ["Python", "LangChain", "Gemini", "RAG"],
    desc: "Experimental workflows and prompt-engineering prototypes written during the Sutherland AI Extract Division internship.",
    link: "https://github.com/Harshan07-web/Langchain-using-genimi",
  },
];

// --- GSSoC 2026 open-source contributions (forked repos) --------------------
export const contributions = [
  {
    name: "Deckflow",
    desc: "AI presentation builder — generate editable slide decks from a prompt, rewrite inline, and export to PPTX or PDF.",
    link: "https://github.com/Harshan07-web/Deckflow",
    upstream: "izhan0102/exdeck",
  },
  {
    name: "BizInsight AI",
    desc: "Converts customer reviews into sentiment analysis, issue detection, and trend tracking in one dashboard.",
    link: "https://github.com/Harshan07-web/BizInsight-AI",
    upstream: "Prateekiiitg56/BizInsight-AI",
  },
  {
    name: "Agri-Vision",
    desc: "Deep learning and computer vision system for cotton-crop growth stage detection and health recommendations.",
    link: "https://github.com/Harshan07-web/Agri-Vision",
    upstream: "neeru24/Agri-Vision",
  },
  {
    name: "Humane-Proxy",
    desc: "Lightweight AI safety middleware with a 3-stage pipeline and MCP server intercepting unsafe prompts.",
    link: "https://github.com/Harshan07-web/Humane-Proxy",
    upstream: "Vishisht16/Humane-Proxy",
  },
  {
    name: "DevPath",
    desc: "Recommends practical coding projects matched to skills, experience level, interests, and available time.",
    link: "https://github.com/Harshan07-web/DevPath",
    upstream: "komalharshita/DevPath",
  },
  {
    name: "Smart Ingredient Checker",
    desc: "Scans product ingredient lists and flags potentially harmful or allergenic compounds.",
    link: "https://github.com/Harshan07-web/Smart-Ingredient-Checker",
    upstream: "Jaiminkansagara1327/Smart-Ingredient-Checker",
  },
  {
    name: "LeetcodeAI",
    desc: "AI-assisted problem-solving companion for structured LeetCode practice.",
    link: "https://github.com/Harshan07-web/LeetcodeAI",
    upstream: "vanshaggarwal27/LeetcodeAI",
  },
];

// --- App / window registry --------------------------------------------------
export const apps = [
  { id: "about", title: "About Me", defaultSize: { width: 540, height: 470 } },
  { id: "projects", title: "Projects", defaultSize: { width: 600, height: 490 } },
  { id: "resume", title: "Resume", defaultSize: { width: 640, height: 520 } },
  { id: "leetcode", title: "LeetCode", defaultSize: { width: 520, height: 460 } },
  { id: "contact", title: "Contact", defaultSize: { width: 480, height: 420 } },
  { id: "terminal", title: "Terminal", defaultSize: { width: 580, height: 400 } },
  { id: "browser", title: "Browser", defaultSize: { width: 640, height: 480 } },
  { id: "github", title: "GitHub", type: "link", url: GITHUB_URL },
  { id: "linkedin", title: "LinkedIn", type: "link", url: LINKEDIN_URL },
  { id: "certificates", title: "Certificates", defaultSize: { width: 460, height: 390 } },
  { id: "hackathons", title: "Hackathons", defaultSize: { width: 500, height: 420 } },
  { id: "gssoc", title: "GSSoC '26", defaultSize: { width: 540, height: 470 } },
  { id: "activities", title: "Activities", defaultSize: { width: 500, height: 430 } },
  { id: "music", title: "Lofi Player", defaultSize: { width: 400, height: 410 } },
  { id: "settings", title: "Settings", defaultSize: { width: 480, height: 430 } },
  { id: "trash", title: "Recycle Bin", defaultSize: { width: 520, height: 380 } },
];
