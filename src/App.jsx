import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Boot from "./components/Boot";
import EnterScreen from "./components/EnterScreen";
import Desktop from "./components/Desktop";
import MobileOS from "./components/mobile/MobileOS";
import useIsMobile from "./hooks/useIsMobile";

const PREFS_KEY = "harshanos_prefs_v1";

export function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
  } catch {
    return {};
  }
}

export function savePrefs(patch) {
  try {
    const next = { ...loadPrefs(), ...patch };
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    return next;
  } catch {
    return patch;
  }
}

// stages: "boot" -> "enter" -> "desktop" (desktop UI on PCs, phone UI on mobile)
export default function App() {
  const [prefs, setPrefs] = useState(() => loadPrefs());
  const [stage, setStage] = useState(() => (prefs.skipBoot ? "desktop" : "boot"));
  const isMobile = useIsMobile();

  const updatePrefs = (patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      savePrefs(next);
      return next;
    });
  };

  return (
    <div className="w-screen h-dvh overflow-hidden bg-[#EAF4FB] text-[#1F2E3B] font-mono select-none">
      <AnimatePresence mode="wait">
        {stage === "boot" && (
          <Boot key="boot" onDone={() => setStage("enter")} />
        )}
        {stage === "enter" && (
          <EnterScreen
            key="enter"
            isMobile={isMobile}
            onEnter={() => setStage("desktop")}
          />
        )}
        {stage === "desktop" &&
          (isMobile ? (
            <MobileOS key="mobile" prefs={prefs} onUpdatePrefs={updatePrefs} />
          ) : (
            <Desktop key="desktop" prefs={prefs} onUpdatePrefs={updatePrefs} />
          ))}
      </AnimatePresence>
    </div>
  );
}
