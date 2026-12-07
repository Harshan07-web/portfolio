import { useState } from "react";
import { projects } from "../../Data/apps";
import {
  AWARDS_AND_LEADERSHIP,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS_GROUPS,
} from "../../Data/profile";
import { ActionIcon } from "../Icons";

export default function ResumeApp() {
  const [copied, setCopied] = useState(false);
  const pdfUrl = `${import.meta.env.BASE_URL}${PROFILE.resumeFileName}`;
  const resumeProjects = projects.slice(0, 3);

  const copyPlainText = async () => {
    const lines = [
      `${PROFILE.name}`,
      `${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}`,
      `GitHub: ${PROFILE.github} | LinkedIn: ${PROFILE.linkedin} | LeetCode: ${PROFILE.leetcode}`,
      "",
      "SUMMARY",
      PROFILE.summary,
      "",
      "EXPERIENCE",
      ...EXPERIENCE.flatMap((e) => [
        `${e.role} - ${e.company} (${e.period})`,
        ...e.bullets.map((b) => `- ${b}`),
      ]),
      "",
      "PROJECTS",
      ...resumeProjects.flatMap((p) => [`${p.name} (${p.period})`, `- ${p.desc}`]),
      "",
      "EDUCATION",
      ...EDUCATION.map((ed) => `${ed.institution} - ${ed.degree} | ${ed.score} | ${ed.period}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <div className="space-y-4 text-xs text-[#24384A]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#CFE3F2]">
        <div className="text-[11px] text-[#58748A]">
          Updated Dec 2026 · 1-Page Format
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={copyPlainText}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#CFE3F2] text-[#24384A] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
          >
            <ActionIcon kind={copied ? "check" : "copy"} className="w-3.5 h-3.5" />
            {copied ? "Copied" : "Copy Text"}
          </button>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#CFE3F2] text-[#24384A] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors"
          >
            <ActionIcon kind="external" className="w-3.5 h-3.5" />
            View PDF
          </a>
          <a
            href={pdfUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#3E8ED9] text-white hover:bg-[#2E7AC2] transition-colors"
          >
            <ActionIcon kind="download" className="w-3.5 h-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Header */}
      <div className="text-center border-b border-[#E8F3FC] pb-3">
        <h2 className="text-lg font-semibold tracking-wide text-[#1F2E3B]">
          {PROFILE.name.toUpperCase()}
        </h2>
        <p className="mt-1 text-[11px] text-[#58748A]">
          {PROFILE.location} · {PROFILE.phone} ·{" "}
          <a href={`mailto:${PROFILE.email}`} className="text-[#3E8ED9] hover:underline">
            {PROFILE.email}
          </a>
        </p>
        <div className="mt-1.5 flex justify-center gap-3 text-[11px] text-[#3E8ED9]">
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
            LinkedIn
          </a>
          <span className="text-[#CFE3F2]">|</span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:underline">
            GitHub
          </a>
          <span className="text-[#CFE3F2]">|</span>
          <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="hover:underline">
            LeetCode
          </a>
        </div>
      </div>

      {/* Summary */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1">
          Summary
        </h3>
        <p className="leading-relaxed text-[#3C5A6E]">{PROFILE.summary}</p>
      </section>

      {/* Skills */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1.5">
          Skills
        </h3>
        <div className="space-y-1">
          {SKILLS_GROUPS.map((g) => (
            <div key={g.category} className="leading-relaxed">
              <span className="font-semibold text-[#1F2E3B]">{g.category}: </span>
              <span className="text-[#3C5A6E]">{g.items.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1.5">
          Experience
        </h3>
        {EXPERIENCE.map((exp) => (
          <div key={exp.role} className="space-y-1">
            <div className="flex justify-between gap-2 font-semibold text-[#1F2E3B]">
              <span>
                {exp.role} — {exp.company}
              </span>
              <span className="text-[#58748A] font-normal shrink-0">{exp.period}</span>
            </div>
            <ul className="list-disc list-outside ml-4 space-y-1 text-[#3C5A6E]">
              {exp.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1.5">
          Projects
        </h3>
        <div className="space-y-2.5">
          {resumeProjects.map((p) => (
            <div key={p.name}>
              <div className="flex justify-between gap-2">
                <div className="font-semibold text-[#1F2E3B]">
                  {p.name}{" "}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="font-normal text-[#3E8ED9] hover:underline"
                  >
                    [GitHub]
                  </a>
                  {p.homepage && (
                    <>
                      {" "}
                      <a
                        href={p.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="font-normal text-[#3E8ED9] hover:underline"
                      >
                        [Live]
                      </a>
                    </>
                  )}
                </div>
                <span className="text-[#58748A] shrink-0">{p.period}</span>
              </div>
              <p className="text-[#3C5A6E] mt-0.5 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1.5">
          Education
        </h3>
        <div className="space-y-1.5">
          {EDUCATION.map((ed) => (
            <div key={ed.institution + ed.degree} className="flex justify-between gap-2">
              <div>
                <span className="font-semibold text-[#1F2E3B]">{ed.institution}</span>
                <span className="text-[#3C5A6E]">
                  {" "}
                  — {ed.degree} | {ed.score}
                </span>
              </div>
              <span className="text-[#58748A] shrink-0">{ed.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section>
        <h3 className="text-[10px] uppercase tracking-wider text-[#3E8ED9] font-semibold mb-1.5">
          Awards &amp; Leadership
        </h3>
        <ul className="list-disc list-outside ml-4 space-y-1 text-[#3C5A6E]">
          {AWARDS_AND_LEADERSHIP.slice(0, 3).map((a) => (
            <li key={a.title}>
              <span className="font-semibold text-[#1F2E3B]">{a.title}</span> — {a.org}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
