import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { apps, projects } from "../../Data/apps";
import { AppIcon, SearchIcon } from "../Icons";

export default function MobileSearch({ onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedApps = apps
      .filter((a) => a.title.toLowerCase().includes(q) || a.id.includes(q))
      .map((app) => ({ key: `app-${app.id}`, title: app.title, subtitle: null, app }));

    if (!q) return matchedApps;

    const projectsApp = apps.find((a) => a.id === "projects");
    const matchedProjects = projects
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.stack?.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 4)
      .map((p) => ({
        key: `proj-${p.name}`,
        title: p.name,
        subtitle: "Project",
        app: projectsApp,
      }));

    return [...matchedApps, ...matchedProjects];
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="absolute inset-0 z-[80] bg-[#EAF4FB]/95 backdrop-blur-md flex flex-col"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex-1 flex items-center gap-2 bg-white border border-[#CFE3F2] rounded-full px-4 py-2.5 focus-within:border-[#3E8ED9] transition-colors">
          <SearchIcon className="w-3.5 h-3.5 text-[#7E97AC]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps or projects..."
            className="flex-1 min-w-0 bg-transparent text-sm text-[#1F2E3B] outline-none placeholder-[#7E97AC]"
          />
        </div>
        <button onClick={onClose} className="text-xs text-[#3E8ED9] active:opacity-60">
          Cancel
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-auto mx-4 mb-4 bg-white border border-[#CFE3F2] rounded-2xl shadow-sm">
        {results.length === 0 && (
          <div className="px-4 py-3 text-xs text-[#7E97AC]">No results</div>
        )}
        {results.map((item) => (
          <button
            key={item.key}
            onClick={() => onSelect(item.app)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm text-[#1F2E3B] border-b border-[#E8F3FC] last:border-b-0 active:bg-[#E8F3FC]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <AppIcon id={item.app.id} className="w-4 h-4 text-[#3E8ED9] shrink-0" />
              <span className="truncate">{item.title}</span>
            </div>
            {item.subtitle && (
              <span className="text-[10px] text-[#7E97AC] shrink-0">{item.subtitle}</span>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
