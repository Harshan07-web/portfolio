import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { apps } from "../Data/apps";
import { LEETCODE_STATS, PROFILE } from "../Data/profile";
import Window, { TASKBAR_HEIGHT } from "./Window";
import Taskbar from "./TaskBar";
import WindowContent from "./WindowContent";
import SearchOverlay from "./SearchOverlay";
import Wallpaper, { DEFAULT_THEME } from "./Wallpaper";
import IntroOverlay from "./IntroOverlay";
import { ActionIcon, AppIcon } from "./Icons";

let zCounter = 12;

const ICON_W = 80;
const ICON_H = 78;
const DRAG_THRESHOLD = 4;
const INTRO_SESSION_KEY = "harshanos_intro_done_session";

const RIGHT_ALIGN_IDS = new Set([
  "settings",
  "browser",
  "music",
  "trash",
  "certificates",
  "hackathons",
  "gssoc",
  "activities",
]);

function computeDefaultIconPositions(vw, vh) {
  const pos = {};
  const usableHeight = Math.max(ICON_H * 3, vh - TASKBAR_HEIGHT - 32);
  const maxRows = Math.max(3, Math.floor(usableHeight / ICON_H));

  let leftIdx = 0;
  let rightIdx = 0;

  apps.forEach((app) => {
    if (RIGHT_ALIGN_IDS.has(app.id)) {
      const col = Math.floor(rightIdx / maxRows);
      const row = rightIdx % maxRows;
      pos[app.id] = {
        top: 20 + row * ICON_H,
        left: Math.max(20, vw - 20 - ICON_W - col * ICON_W),
      };
      rightIdx++;
    } else {
      const col = Math.floor(leftIdx / maxRows);
      const row = leftIdx % maxRows;
      pos[app.id] = {
        top: 20 + row * ICON_H,
        left: 20 + col * ICON_W,
      };
      leftIdx++;
    }
  });

  return pos;
}

export default function Desktop({ prefs = {}, onUpdatePrefs }) {
  const [openWindows, setOpenWindows] = useState([]);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [introDone, setIntroDone] = useState(() => {
    if (prefs.skipBoot) return true;
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [taskbarTheme, setTaskbarTheme] = useState(DEFAULT_THEME);
  const hasCustomLayout = useRef(false);

  const showQuickCard = prefs.showQuickCard !== false;
  const selectedWallpaperId = prefs.selectedWallpaperId ?? null;
  const autoRotate = prefs.autoRotateWallpaper !== false;

  const [iconPos, setIconPos] = useState(() => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    return computeDefaultIconPositions(vw, vh);
  });

  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (!hasCustomLayout.current) {
        setIconPos(computeDefaultIconPositions(vw, vh));
      } else {
        const maxLeft = Math.max(0, vw - ICON_W);
        const maxTop = Math.max(0, vh - TASKBAR_HEIGHT - ICON_H);
        setIconPos((prev) => {
          const next = {};
          for (const [id, p] of Object.entries(prev)) {
            next[id] = {
              top: Math.min(Math.max(0, p.top), maxTop),
              left: Math.min(Math.max(0, p.left), maxLeft),
            };
          }
          return next;
        });
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleIntroDone = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setIntroDone(true);
  }, []);

  const replayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      // ignore
    }
    setIntroDone(false);
  }, []);

  const resetIcons = useCallback(() => {
    hasCustomLayout.current = false;
    setIconPos(computeDefaultIconPositions(window.innerWidth, window.innerHeight));
  }, []);

  const dragInfo = useRef(null);

  const openApp = useCallback((appOrId) => {
    const app = typeof appOrId === "string" ? apps.find((a) => a.id === appOrId) : appOrId;
    if (!app) return;

    if (app.type === "link") {
      window.open(app.url, "_blank", "noopener,noreferrer");
      return;
    }
    setOpenWindows((prev) => {
      const existing = prev.find((w) => w.id === app.id);
      if (existing) {
        zCounter += 1;
        return prev.map((w) =>
          w.id === app.id ? { ...w, minimized: false, z: zCounter } : w
        );
      }
      zCounter += 1;
      return [...prev, { id: app.id, z: zCounter, minimized: false, cascadeIndex: prev.length }];
    });
  }, []);

  const closeWindow = useCallback(
    (id) => setOpenWindows((prev) => prev.filter((w) => w.id !== id)),
    []
  );

  const focusWindow = useCallback((id) => {
    zCounter += 1;
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: zCounter } : w))
    );
  }, []);

  const toggleMinimize = useCallback(
    (id) =>
      setOpenWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, minimized: !w.minimized } : w))
      ),
    []
  );

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }

      const tag = document.activeElement?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA";

      if (e.key === "Enter" && !inInput && !searchOpen && selectedIcon && introDone) {
        const app = apps.find((a) => a.id === selectedIcon);
        if (app) openApp(app);
        return;
      }

      const visible = openWindows.filter((w) => !w.minimized);
      if (visible.length === 0) return;
      const focused = visible.reduce((a, b) => (a.z > b.z ? a : b));

      if (e.key === "Escape" && !searchOpen) {
        closeWindow(focused.id);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMinimize(focused.id);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openWindows, searchOpen, selectedIcon, introDone, openApp, closeWindow, toggleMinimize]);

  const ICON_MARGIN = 2;
  const rectsOverlap = (a, b) =>
    a.left < b.left + ICON_W - ICON_MARGIN &&
    a.left + ICON_W - ICON_MARGIN > b.left &&
    a.top < b.top + ICON_H - ICON_MARGIN &&
    a.top + ICON_H - ICON_MARGIN > b.top;

  const collidesWithOther = (id, candidate, positions) =>
    apps.some((other) => {
      if (other.id === id) return false;
      const otherPos = positions[other.id];
      if (!otherPos) return false;
      return rectsOverlap(candidate, otherPos);
    });

  const ORIGIN = { top: 20, left: 20 };
  const toCell = (pos) => ({
    col: Math.round((pos.left - ORIGIN.left) / ICON_W),
    row: Math.round((pos.top - ORIGIN.top) / ICON_H),
  });
  const fromCell = (cell) => ({
    top: ORIGIN.top + cell.row * ICON_H,
    left: ORIGIN.left + cell.col * ICON_W,
  });
  const cellInBounds = (cell) => {
    const pos = fromCell(cell);
    const maxLeft = window.innerWidth - ICON_W;
    const maxTop = window.innerHeight - TASKBAR_HEIGHT - ICON_H;
    return pos.left >= 0 && pos.left <= maxLeft && pos.top >= 0 && pos.top <= maxTop;
  };

  const findFreeSpot = (id, desiredPos, positions) => {
    const desiredCell = toCell(desiredPos);
    const tryCell = (cell) => {
      if (!cellInBounds(cell)) return null;
      const pos = fromCell(cell);
      if (collidesWithOther(id, pos, positions)) return null;
      return pos;
    };

    const direct = tryCell(desiredCell);
    if (direct) return direct;

    for (let radius = 1; radius <= 40; radius++) {
      const candidates = [];
      for (let c = -radius; c <= radius; c++) {
        candidates.push({ row: desiredCell.row + radius, col: desiredCell.col + c });
        candidates.push({ row: desiredCell.row - radius, col: desiredCell.col + c });
      }
      for (let r = -radius + 1; r < radius; r++) {
        candidates.push({ row: desiredCell.row + r, col: desiredCell.col + radius });
        candidates.push({ row: desiredCell.row + r, col: desiredCell.col - radius });
      }
      for (const cell of candidates) {
        const pos = tryCell(cell);
        if (pos) return pos;
      }
    }
    return desiredPos;
  };

  const startIconDrag = (e, app) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    const start = iconPos[app.id] || { top: 20, left: 20 };
    dragInfo.current = {
      id: app.id,
      startX: e.clientX,
      startY: e.clientY,
      startTop: start.top,
      startLeft: start.left,
      moved: false,
    };

    const onMove = (ev) => {
      const info = dragInfo.current;
      if (!info) return;
      const dx = ev.clientX - info.startX;
      const dy = ev.clientY - info.startY;
      if (!info.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        info.moved = true;
        hasCustomLayout.current = true;
        setSelectedIcon(info.id);
      }
      if (!info.moved) return;

      const maxLeft = window.innerWidth - ICON_W;
      const maxTop = window.innerHeight - TASKBAR_HEIGHT - ICON_H;
      const candidate = {
        top: Math.min(Math.max(0, info.startTop + dy), Math.max(0, maxTop)),
        left: Math.min(Math.max(0, info.startLeft + dx), Math.max(0, maxLeft)),
      };

      setIconPos((prev) => ({
        ...prev,
        [info.id]: candidate,
      }));
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      const info = dragInfo.current;
      dragInfo.current = null;
      if (!info || !info.moved) return;

      setIconPos((prev) => {
        const droppedAt = prev[info.id];
        if (!droppedAt) return prev;
        const resolved = findFreeSpot(info.id, droppedAt, prev);
        return { ...prev, [info.id]: resolved };
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const settingsCtx = {
    selectedWallpaperId,
    setSelectedWallpaperId: (id) => onUpdatePrefs?.({ selectedWallpaperId: id }),
    autoRotate,
    setAutoRotate: (v) => onUpdatePrefs?.({ autoRotateWallpaper: v }),
    showQuickCard,
    setShowQuickCard: (v) => onUpdatePrefs?.({ showQuickCard: v }),
    skipBoot: Boolean(prefs.skipBoot),
    setSkipBoot: (v) => onUpdatePrefs?.({ skipBoot: v }),
    onResetIcons: resetIcons,
    onReplayIntro: replayIntro,
    theme: taskbarTheme,
  };

  const visibleWindows = openWindows.filter((w) => !w.minimized);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="w-full h-full relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 12% 8%, rgba(62,142,217,0.16), transparent 42%)," +
          "radial-gradient(circle at 88% 14%, rgba(95,181,232,0.14), transparent 45%)," +
          "radial-gradient(circle at 78% 88%, rgba(62,142,217,0.12), transparent 40%)," +
          "radial-gradient(circle at 8% 86%, rgba(207,227,242,0.5), transparent 45%)," +
          "linear-gradient(160deg, #EFF8FF 0%, #E6F3FC 45%, #DCEEF9 100%)",
      }}
      onMouseDown={() => setSelectedIcon(null)}
    >
      <Wallpaper
        active={introDone}
        selectedWallpaperId={selectedWallpaperId}
        autoRotate={autoRotate}
        onPaletteChange={setTaskbarTheme}
      />

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="15%" cy="20%" r="220" fill="none" stroke="#3E8ED9" strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="15%" cy="20%" r="140" fill="none" stroke="#3E8ED9" strokeOpacity="0.05" strokeWidth="1" />
        <circle cx="85%" cy="78%" r="260" fill="none" stroke="#3E8ED9" strokeOpacity="0.05" strokeWidth="1" />
        <line x1="0" y1="35%" x2="100%" y2="30%" stroke="#3E8ED9" strokeOpacity="0.04" strokeWidth="1" />
        <line x1="0" y1="72%" x2="100%" y2="76%" stroke="#3E8ED9" strokeOpacity="0.04" strokeWidth="1" />
      </svg>

      <AnimatePresence>
        {!introDone && <IntroOverlay key="intro" onDone={handleIntroDone} />}
      </AnimatePresence>

      {/* Desktop Icons */}
      {apps.map((app) => {
        const p = iconPos[app.id] || { top: 20, left: 20 };
        return (
          <button
            key={app.id}
            onMouseDown={(e) => startIconDrag(e, app)}
            onClick={(e) => {
              e.stopPropagation();
              if (!dragInfo.current || !dragInfo.current.moved) {
                setSelectedIcon(app.id);
              }
            }}
            onDoubleClick={() => openApp(app)}
            style={{ position: "absolute", top: p.top, left: p.left, width: ICON_W }}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg select-none cursor-default transition-colors ${
              selectedIcon === app.id
                ? introDone
                  ? "bg-white/20 ring-1 ring-white/40"
                  : "bg-[#3E8ED9]/15"
                : "hover:bg-white/10"
            }`}
            title={`Double-click to open ${app.title}`}
          >
            <AppIcon
              id={app.id}
              className={`w-7 h-7 transition-colors ${
                introDone ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]" : "text-[#24384A]"
              }`}
            />
            <span
              className={`text-[11px] text-center leading-tight transition-colors ${
                introDone
                  ? "text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]"
                  : "text-[#1F2E3B]"
              }`}
            >
              {app.title}
            </span>
          </button>
        );
      })}

      {/* Quick Workspace Overview Card (dismissible, stays behind open windows) */}
      <AnimatePresence>
        {introDone && showQuickCard && visibleWindows.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] w-[min(460px,calc(100vw-380px))] min-w-[340px] max-w-[460px] bg-white/86 backdrop-blur-md border border-[#CFE3F2] rounded-xl shadow-lg p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#3E8ED9]" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#3E8ED9]">
                    HarshanOS Workspace
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl font-medium text-[#1F2E3B] tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-[11px] text-[#58748A] mt-0.5">
                  {PROFILE.role} · {PROFILE.location}
                </p>
              </div>
              <button
                onClick={() => onUpdatePrefs?.({ showQuickCard: false })}
                className="p-1 rounded-md text-[#7E97AC] hover:text-[#1F2E3B] hover:bg-[#E8F3FC] transition-colors"
                title="Hide workspace card (re-enable in Settings)"
                aria-label="Hide workspace card"
              >
                <ActionIcon kind="close" className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#3C5A6E]">
              B.E. CSE (AI &amp; ML) &apos;27 (CGPA 8.57). Building FastAPI backends, ETL pipelines,
              ML decision models, and clean web interfaces.
            </p>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-[#E8F3FC]/80 border border-[#CFE3F2] py-2 px-2">
                <div className="text-xs font-semibold text-[#1F2E3B]">10+</div>
                <div className="text-[10px] text-[#58748A]">Projects</div>
              </div>
              <div className="rounded-lg bg-[#E8F3FC]/80 border border-[#CFE3F2] py-2 px-2">
                <div className="text-xs font-semibold text-[#1F2E3B]">{LEETCODE_STATS.totalSolved}</div>
                <div className="text-[10px] text-[#58748A]">LeetCode</div>
              </div>
              <div className="rounded-lg bg-[#E8F3FC]/80 border border-[#CFE3F2] py-2 px-2">
                <div className="text-xs font-semibold text-[#1F2E3B]">8.57</div>
                <div className="text-[10px] text-[#58748A]">CGPA</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => openApp("resume")}
                className="px-3 py-1.5 rounded-md bg-[#3E8ED9] text-white text-xs hover:bg-[#2E7AC2] transition-colors cursor-pointer"
              >
                Open Resume
              </button>
              <button
                onClick={() => openApp("projects")}
                className="px-3 py-1.5 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] text-xs hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                onClick={() => openApp("about")}
                className="px-3 py-1.5 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] text-xs hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
              >
                Experience &amp; About
              </button>
              <button
                onClick={() => openApp("leetcode")}
                className="px-3 py-1.5 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] text-xs hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
              >
                DSA
              </button>
              <button
                onClick={() => openApp("terminal")}
                className="px-3 py-1.5 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] text-xs hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
              >
                Terminal
              </button>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#E8F3FC] flex items-center justify-between text-[10px] text-[#7E97AC]">
              <span>Double-click desktop icons to launch apps</span>
              <span>Ctrl+K to search</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open Windows */}
      <AnimatePresence>
        {openWindows.map((w) => {
          const app = apps.find((a) => a.id === w.id);
          if (!app || w.minimized) return null;
          return (
            <Window
              key={w.id}
              app={app}
              z={w.z}
              cascadeIndex={w.cascadeIndex || 0}
              onClose={() => closeWindow(w.id)}
              onFocus={() => focusWindow(w.id)}
              onMinimize={() => toggleMinimize(w.id)}
            >
              <WindowContent
                appId={w.id}
                onOpenApp={openApp}
                settings={settingsCtx}
              />
            </Window>
          );
        })}
      </AnimatePresence>

      <Taskbar
        theme={taskbarTheme}
        openWindows={openWindows}
        apps={apps}
        onIconClick={(id) => {
          const w = openWindows.find((win) => win.id === id);
          if (w?.minimized) toggleMinimize(id);
          else focusWindow(id);
        }}
        onSearchOpen={() => setSearchOpen(true)}
        onCloseWindow={closeWindow}
        onOpenApp={openApp}
      />

      <AnimatePresence>
        {searchOpen && (
          <SearchOverlay
            onClose={() => setSearchOpen(false)}
            onSelect={(app) => openApp(app)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
