import { useMemo, useState } from "react";
import { projects } from "../../Data/apps";
import { ActionIcon } from "../Icons";

const CATEGORIES = ["All", "Data & Pipelines", "AI / ML", "Systems & Web3"];

export default function ProjectsApp() {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    if (category === "All") return projects;
    return projects.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E8F3FC]">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 rounded-md text-[11px] border transition-colors cursor-pointer ${
                category === cat
                  ? "bg-[#3E8ED9] text-white border-[#3E8ED9]"
                  : "bg-white text-[#58748A] border-[#CFE3F2] hover:border-[#3E8ED9] hover:text-[#3E8ED9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="text-[10px] text-[#7E97AC]">{filtered.length} shown</span>
      </div>

      <div className="space-y-3">
        {filtered.map((p) => (
          <div
            key={p.name}
            className="border border-[#CFE3F2] rounded-lg p-3.5 bg-white hover:border-[#3E8ED9]/70 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#1F2E3B]">{p.name}</span>
                  {p.featured && (
                    <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#3E8ED9]/10 text-[#3E8ED9]">
                      Featured
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-[#7E97AC] mt-0.5">
                  {p.category} · {p.period}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {p.homepage && (
                  <a
                    href={p.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#3E8ED9] text-white text-[11px] hover:bg-[#2E7AC2] transition-colors"
                  >
                    Live
                    <ActionIcon kind="external" className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#CFE3F2] text-[#24384A] text-[11px] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors"
                >
                  Code
                  <ActionIcon kind="external" className="w-3 h-3" />
                </a>
              </div>
            </div>

            <p className="text-xs text-[#3C5A6E] mt-2 leading-relaxed">{p.desc}</p>

            {p.highlights && p.highlights.length > 0 && (
              <ul className="mt-2 space-y-1 text-[11px] text-[#58748A] list-disc list-outside ml-4">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            {p.stack && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-[#E8F3FC] text-[#24384A] text-[10px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
