import {
  ABOUT_HIGHLIGHTS,
  CORE_TAGS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
} from "../../Data/profile";

export default function AboutApp({ onOpenApp }) {
  return (
    <div className="space-y-5 leading-relaxed">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3E8ED9] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3E8ED9]" />
          </span>
          <span className="text-[10px] font-mono text-[#6E8CA0] tracking-wider">
            SYSTEM_ONLINE · CHENNAI, IN
          </span>
        </div>
        {onOpenApp && (
          <div className="flex gap-1.5">
            <button
              onClick={() => onOpenApp("resume")}
              className="text-[10px] px-2.5 py-1 rounded border border-[#CFE3F2] text-[#3E8ED9] hover:bg-[#E8F3FC] transition-colors cursor-pointer"
            >
              Resume
            </button>
            <button
              onClick={() => onOpenApp("projects")}
              className="text-[10px] px-2.5 py-1 rounded border border-[#CFE3F2] text-[#3E8ED9] hover:bg-[#E8F3FC] transition-colors cursor-pointer"
            >
              Projects
            </button>
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm text-[#24384A]">{PROFILE.summary}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ABOUT_HIGHLIGHTS.map((item, idx) => (
          <div
            key={item.title}
            className={`bg-[#E8F3FC]/60 border border-[#CFE3F2] p-3.5 rounded-lg ${
              idx === ABOUT_HIGHLIGHTS.length - 1 ? "sm:col-span-2" : ""
            }`}
          >
            <h3 className="text-[10px] font-mono text-[#3E8ED9] mb-1.5 uppercase tracking-wider">
              {item.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#3C5A6E]">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="border border-[#CFE3F2] rounded-lg p-3.5 bg-white">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-[10px] font-mono text-[#3E8ED9] uppercase tracking-wider">
            Experience
          </h3>
          <span className="text-[10px] text-[#7E97AC]">{EXPERIENCE[0].period}</span>
        </div>
        <div className="text-xs font-semibold text-[#1F2E3B]">
          {EXPERIENCE[0].role} — {EXPERIENCE[0].company}
        </div>
        <ul className="mt-2 space-y-1.5 text-xs text-[#3C5A6E] list-disc list-outside ml-4">
          {EXPERIENCE[0].bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      <div className="border border-[#CFE3F2] rounded-lg p-3.5 bg-white">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[10px] font-mono text-[#3E8ED9] uppercase tracking-wider mb-1">
              Education
            </h3>
            <div className="text-xs font-semibold text-[#1F2E3B]">
              {EDUCATION[0].institution}
            </div>
            <div className="text-xs text-[#58748A] mt-0.5">{EDUCATION[0].degree}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs font-semibold text-[#3E8ED9]">CGPA 8.57</div>
            <div className="text-[10px] text-[#7E97AC]">Class of 2027</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CORE_TAGS.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 bg-[#3E8ED9]/5 border border-[#3E8ED9]/20 rounded-md text-[10px] text-[#3E8ED9] font-mono tracking-wide"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
