import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { apps, projects } from "../Data/apps";
import { AppIcon } from "./Icons";

export default function SearchOverlay({ onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedApps = apps
      .filter((a) => a.title.toLowerCase().includes(q) || a.id.includes(q))
      .map((app) => ({
        key: `app-${app.id}`,
        kind: app.type === "link" ? "External" : "App",
        title: app.title,
        app,
      }));

    if (!q) return matchedApps;

    const projectsApp = apps.find((a) => a.id === "projects");
    const matchedProjects = projects
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.stack?.some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 4)
      .map((p) => ({
        key: `proj-${p.name}`,
        kind: "Project",
        title: p.name,
        subtitle: p.stack?.slice(0, 3).join(" · "),
        app: projectsApp,
      }));

    return [...matchedApps, ...matchedProjects];
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const handler = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter" && items[activeIndex]) {
        e.preventDefault();
        onSelect(items[activeIndex].app);
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onSelect, items, activeIndex]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
      className="absolute inset-0 bg-[#1F2E3B]/30 z-[120] flex items-start justify-center pt-28 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white border border-[#CFE3F2] shadow-xl rounded-lg overflow-hidden"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search apps, projects, or stack (e.g. FastAPI, Resume)..."
          className="w-full px-4 py-3 bg-transparent text-sm text-[#1F2E3B] outline-none border-b border-[#CFE3F2] placeholder-[#7E97AC]"
        />
        <div className="max-h-72 overflow-auto">
          {items.length === 0 && (
            <div className="px-4 py-3 text-xs text-[#7E97AC]">No matching apps or projects</div>
          )}
          {items.map((item, idx) => (
            <button
              key={item.key}
              onClick={() => {
                onSelect(item.app);
                onClose();
              }}
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                idx === activeIndex ? "bg-[#E8F3FC]" : "hover:bg-[#E8F3FC]/60"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <AppIcon id={item.app.id} className="w-4 h-4 text-[#3E8ED9] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[#1F2E3B] truncate">{item.title}</div>
                  {item.subtitle && (
                    <div className="text-[10px] text-[#7E97AC] truncate">{item.subtitle}</div>
                  )}
                </div>
              </div>
              <span className="text-[10px] text-[#58748A] bg-[#E8F3FC] px-2 py-0.5 rounded shrink-0">
                {item.kind}
              </span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
