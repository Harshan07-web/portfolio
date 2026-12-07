import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "../Data/profile";

const INSTRUCTIONS_DELAY_MS = 350;
const AUTO_DISMISS_MS = 5500;

export default function IntroOverlay({ onDone }) {
  const [showInstructions, setShowInstructions] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const dismissed = useRef(false);

  const dismiss = () => {
    if (dismissed.current) return;
    dismissed.current = true;
    setLeaving(true);
    setTimeout(() => onDone?.(), 360);
  };

  useEffect(() => {
    const t1 = setTimeout(() => setShowInstructions(true), INSTRUCTIONS_DELAY_MS);
    const t2 = setTimeout(dismiss, INSTRUCTIONS_DELAY_MS + AUTO_DISMISS_MS);
    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <motion.div
      onClick={dismiss}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center select-none cursor-pointer bg-[#EAF4FB]/35 backdrop-blur-[2px]"
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.36, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-center px-6"
      >
        <h1 className="text-5xl sm:text-7xl font-medium text-[#1F2E3B] tracking-tighter drop-shadow-sm">
          {PROFILE.name}
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-[#3E8ED9] font-mono uppercase tracking-[0.22em]">
          {PROFILE.role}
        </p>
      </motion.div>

      <AnimatePresence>
        {showInstructions && !leaving && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-8 max-w-sm w-[90%] sm:w-auto bg-white/92 backdrop-blur-md border border-[#CFE3F2] rounded-xl shadow-lg px-5 py-4"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3E8ED9]/10 text-[#3E8ED9] text-xs font-semibold">
                i
              </div>
              <div>
                <p className="text-xs leading-relaxed text-[#24384A]">
                  Double-click desktop icons, launch from the taskbar, or use the quick workspace
                  card to browse projects, resume, and terminal.
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-wider text-[#3E8ED9]">
                  Click anywhere or press Enter to continue
                </p>
              </div>
            </div>
            <div className="mt-3 h-[2px] w-full bg-[#E8F3FC] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: AUTO_DISMISS_MS / 1000, ease: "linear" }}
                className="h-full bg-[#3E8ED9]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
