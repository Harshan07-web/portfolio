import { useEffect, useRef, useState } from "react";
import { apps, projects, LINKEDIN_URL, GITHUB_URL, EMAIL, LEETCODE_URL } from "../Data/apps";
import {
  AWARDS_AND_LEADERSHIP,
  EDUCATION,
  EXPERIENCE,
  LEETCODE_STATS,
  PROFILE,
  SKILLS_GROUPS,
} from "../Data/profile";

const PROMPT = "harshan@portfolio ~ %";

const COMMAND_NAMES = [
  "help",
  "about",
  "experience",
  "skills",
  "projects",
  "leetcode",
  "education",
  "awards",
  "contact",
  "open",
  "github",
  "linkedin",
  "resume",
  "neofetch",
  "ls",
  "cat",
  "whoami",
  "date",
  "echo",
  "clear",
];

function buildOutput(raw, onOpenApp) {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const arg = args.join(" ");

  switch (cmd) {
    case "":
      return [];

    case "help":
      return [
        "available commands:",
        "  about          short bio & focus",
        "  experience     internship history",
        "  skills         technical stack",
        "  projects       personal & ML/ETL projects",
        "  leetcode       DSA stats & recent AC problems",
        "  education      academic background",
        "  awards         honors & club leadership",
        "  contact        email, phone & profiles",
        "  open <app>     launch an OS window (e.g. open resume)",
        "  neofetch       system summary",
        "  resume         open PDF resume",
        "  github         open GitHub profile",
        "  linkedin       open LinkedIn profile",
        "  ls / cat       inspect virtual files",
        "  clear          clear terminal output",
      ];

    case "about":
      return [PROFILE.summary];

    case "experience":
      return EXPERIENCE.flatMap((e) => [
        `${e.role} @ ${e.company} (${e.period})`,
        ...e.bullets.map((b) => `  - ${b}`),
      ]);

    case "skills":
      return SKILLS_GROUPS.map((g) => `${g.category.padEnd(26, " ")}: ${g.items.join(", ")}`);

    case "projects":
      return projects.flatMap((p) => [`${p.name} [${p.period}] — ${p.desc}`, ""]);

    case "leetcode":
      return [
        `handle   : ${LEETCODE_STATS.username}`,
        `solved   : ${LEETCODE_STATS.totalSolved} (Easy ${LEETCODE_STATS.easy} / Medium ${LEETCODE_STATS.medium} / Hard ${LEETCODE_STATS.hard})`,
        `streak   : ${LEETCODE_STATS.streak} days · ${LEETCODE_STATS.activeDays} active days`,
        `recent   : ${LEETCODE_STATS.recentSolved.slice(0, 4).map((x) => x.title).join(", ")}`,
      ];

    case "education":
      return EDUCATION.map(
        (ed) => `${ed.institution} | ${ed.degree} | ${ed.score} (${ed.period})`
      );

    case "awards":
      return AWARDS_AND_LEADERSHIP.map((a) => `- ${a.title} (${a.org})`);

    case "contact":
      return [
        `email    : ${EMAIL}`,
        `phone    : ${PROFILE.phone}`,
        `location : ${PROFILE.location}`,
        `github   : ${GITHUB_URL.replace("https://", "")}`,
        `linkedin : ${LINKEDIN_URL.replace("https://www.", "")}`,
        `leetcode : ${LEETCODE_URL.replace("https://", "")}`,
      ];

    case "open": {
      if (!arg) {
        return [`usage: open <app> — available: ${apps.map((a) => a.id).join(", ")}`];
      }
      const match = apps.find(
        (a) => a.id === arg.toLowerCase() || a.title.toLowerCase() === arg.toLowerCase()
      );
      if (!match) return [`open: unknown app '${arg}'`];
      onOpenApp?.(match);
      return [`launching ${match.title} ...`];
    }

    case "github":
      window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
      return [`opening ${GITHUB_URL.replace("https://", "")} ...`];

    case "linkedin":
      window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
      return ["opening linkedin ..."];

    case "resume": {
      const pdfUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
      return [`opening ${PROFILE.resumeFileName} ...`];
    }

    case "neofetch":
      return [
        `harshan@HarshanOS`,
        `-----------------`,
        `OS       : HarshanOS 2.6`,
        `User     : ${PROFILE.name} (B.E. CSE AI&ML '27)`,
        `CGPA     : 8.57 (Sem 6)`,
        `Location : ${PROFILE.location}`,
        `Stack    : Python, FastAPI, React, MySQL, LangChain`,
        `LeetCode : ${LEETCODE_STATS.totalSolved} solved (${LEETCODE_STATS.username})`,
      ];

    case "whoami":
      return ["harshan — developer who built an OS inside his portfolio."];

    case "date":
      return [new Date().toString()];

    case "echo":
      return [arg || ""];

    case "ls":
      return ["about.txt  experience.txt  skills.txt  projects/  leetcode.json  resume.pdf  contact.txt"];

    case "cat":
      if (arg === "about.txt") return buildOutput("about", onOpenApp);
      if (arg === "experience.txt") return buildOutput("experience", onOpenApp);
      if (arg === "skills.txt") return buildOutput("skills", onOpenApp);
      if (arg === "leetcode.json") return buildOutput("leetcode", onOpenApp);
      if (arg === "contact.txt") return buildOutput("contact", onOpenApp);
      return [`cat: ${arg || "(no file)"}: No such file or directory`];

    case "sudo":
      if (arg === "hire-harshan") {
        return [
          "[sudo] password for visitor: ********",
          "permission granted.",
          "initiating hiring sequence... done.",
          `reach out directly at ${EMAIL} or ${PROFILE.phone}.`,
        ];
      }
      return [`sudo: ${arg}: command not found`];

    default:
      return [`command not found: ${cmd} — try 'help'`];
  }
}

export default function Terminal({ onOpenApp }) {
  const [lines, setLines] = useState([
    "HarshanOS Terminal v2.6 — type 'help' for commands, 'Tab' to autocomplete.",
    "",
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIndex, setHistIndex] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const executeCommand = (raw) => {
    if (raw.trim() === "clear") {
      setLines([]);
      return;
    }
    const output = buildOutput(raw, onOpenApp);
    setLines((prev) => [...prev, `${PROMPT} ${raw}`, ...output]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const matches = COMMAND_NAMES.filter((c) => c.startsWith(val));
      if (matches.length === 1) {
        setInput(matches[0] + (matches[0] === "open" || matches[0] === "cat" ? " " : ""));
      } else if (matches.length > 1) {
        setLines((prev) => [...prev, `${PROMPT} ${input}`, matches.join("  ")]);
      }
      return;
    }

    if (e.key === "Enter") {
      if (input.trim() !== "") {
        setHistory((h) => [...h, input]);
      }
      executeCommand(input);
      setInput("");
      setHistIndex(null);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = histIndex === null ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex === null) return;
      const nextIndex = histIndex + 1;
      if (nextIndex >= history.length) {
        setHistIndex(null);
        setInput("");
      } else {
        setHistIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full w-full bg-[#17232D] text-[#D6EAF7] font-mono text-xs rounded-md p-3 overflow-auto -m-4"
      style={{ height: "calc(100% + 2rem)", width: "calc(100% + 2rem)" }}
    >
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap leading-relaxed">
          {line}
        </div>
      ))}
      <div className="flex gap-2">
        <span className="text-[#5FB5E8] shrink-0">{PROMPT}</span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 min-w-0 bg-transparent outline-none text-[#D6EAF7] caret-[#5FB5E8]"
          spellCheck={false}
          autoComplete="off"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
