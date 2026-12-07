import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const STEPS = [
  { at: 0, label: "Initializing HarshanOS" },
  { at: 28, label: "Mounting projects & pipeline logs" },
  { at: 62, label: "Loading resume & stats" },
  { at: 88, label: "Ready" },
];

export default function Boot({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState(STEPS[0].label);
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    onDone();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 12 + Math.random() * 10);
        const step = [...STEPS].reverse().find((s) => next >= s.at);
        if (step) setLabel(step.label);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(finish, 260);
        }
        return next;
      });
    }, 95);

    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col items-center justify-center gap-7 bg-[#EAF4FB] px-6"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-11 h-11 rounded-xl border border-[#CFE3F2] bg-white/80 flex items-center justify-center shadow-xs">
          <svg viewBox="0 0 24 24" fill="none" stroke="#3E8ED9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M6 6v12M6 12h6M12 6v12" />
            <path d="M15.5 17.5h3.5" />
          </svg>
        </div>
        <div className="text-xl tracking-[0.22em] text-[#1F2E3B] font-medium">HARSHAN OS</div>
      </div>

      <div className="w-64">
        <div className="h-[3px] w-full bg-[#CFE3F2] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#3E8ED9] transition-all duration-100 ease-out rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="mt-3 text-[11px] text-[#58748A] flex justify-between">
          <span>{label}...</span>
          <span>{Math.min(Math.round(progress), 100)}%</span>
        </div>
      </div>

      <button
        onClick={finish}
        className="text-[10px] uppercase tracking-widest text-[#7E97AC] hover:text-[#3E8ED9] transition-colors"
      >
        Skip [Esc]
      </button>
    </motion.div>
  );
}
