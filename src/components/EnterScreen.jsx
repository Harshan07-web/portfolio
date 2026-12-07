import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../Data/profile";

export default function EnterScreen({ onEnter, isMobile = false }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 15);
    const handler = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      clearInterval(t);
      window.removeEventListener("keydown", handler);
    };
  }, [onEnter]);

  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      transition={{ duration: 0.45 }}
      drag={isMobile ? "y" : false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.5, bottom: 0 }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -80 || info.velocity.y < -500) onEnter();
      }}
      className="relative w-full h-full flex flex-col items-center justify-center gap-8 bg-[#EAF4FB] px-6"
    >
      <div className="text-center">
        <div className="text-6xl font-light tracking-tight text-[#1F2E3B]">{time}</div>
        <div className="text-[#58748A] mt-2 text-sm">{date}</div>
      </div>

      <div className="text-center space-y-1">
        <div className="text-sm font-medium text-[#1F2E3B] tracking-wide">{PROFILE.name}</div>
        <div className="text-[11px] text-[#58748A]">{PROFILE.tagline}</div>
      </div>

      <button
        onClick={onEnter}
        className="border border-[#3E8ED9] text-[#3E8ED9] bg-white/60 px-8 py-2.5 text-xs tracking-wider uppercase rounded-full hover:bg-[#3E8ED9] hover:text-white transition-colors duration-200 cursor-pointer"
      >
        {isMobile ? "Tap to unlock" : "Press Enter to Unlock"}
      </button>

      {isMobile && (
        <div
          className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 text-[10px] tracking-widest uppercase text-[#7E97AC]"
          style={{ paddingBottom: "max(24px, env(safe-area-inset-bottom, 0px))" }}
        >
          <span>Swipe up</span>
          <span className="block w-28 h-1 rounded-full bg-[#1F2E3B]/25" />
        </div>
      )}
    </motion.div>
  );
}
