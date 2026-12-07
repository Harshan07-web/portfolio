import { useEffect, useRef, useState } from "react";
import { apps } from "../Data/apps";
import { loadActivityFeed, NOTIF_SEEN_KEY } from "../lib/activityFeed";
import {
  ActionIcon,
  AppIcon,
  SearchIcon,
  WifiIcon,
  StartIcon,
  BatteryIcon,
  BellIcon,
  NotificationIcon,
} from "./Icons";
import WeatherWidget from "./WeatherWidget";

const BATTERY_TICK_MS = 4 * 60 * 1000;
const BATTERY_FLOOR = 6;

const PINNED_IDS = ["projects", "resume", "terminal", "github", "linkedin"];

function CalendarPopup({ date }) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const today = date.getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = date.toLocaleDateString([], { month: "long", year: "numeric" });

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="absolute bottom-12 right-0 w-64 bg-white border border-[#CFE3F2] rounded-lg shadow-xl overflow-hidden z-[160]">
      <div className="px-3 py-2 text-xs text-[#1F2E3B] border-b border-[#CFE3F2] font-medium">
        {monthName}
      </div>
      <div className="grid grid-cols-7 gap-y-1 px-2 py-2 text-center">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="text-[10px] text-[#7E97AC]">
            {d}
          </span>
        ))}
        {cells.map((d, i) => (
          <span
            key={i}
            className={`text-[11px] py-1 rounded-full ${
              d === today ? "bg-[#3E8ED9] text-white" : d ? "text-[#24384A]" : ""
            }`}
          >
            {d || ""}
          </span>
        ))}
      </div>
    </div>
  );
}

function NotificationPanel({ notifications, loading, onRefresh }) {
  return (
    <div className="fixed top-0 right-0 bottom-11 w-80 bg-white border-l border-[#CFE3F2] shadow-xl z-[150] flex flex-col">
      <div className="px-4 py-3 border-b border-[#CFE3F2] text-xs tracking-wide text-[#1F2E3B] flex justify-between items-center">
        <span>Activity Feed</span>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-[#3E8ED9] bg-[#3E8ED9]/10 px-2 py-0.5 rounded">
            LIVE
          </span>
          <button
            onClick={onRefresh}
            className="p-1 rounded text-[#58748A] hover:text-[#3E8ED9] hover:bg-[#E8F3FC] transition-colors"
            title="Refresh feed"
            aria-label="Refresh feed"
          >
            <ActionIcon kind="refresh" className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        {loading && notifications.length === 0 && (
          <div className="px-4 py-6 text-center text-xs text-[#7E97AC] animate-pulse">
            Syncing logs...
          </div>
        )}
        {!loading && notifications.length === 0 && (
          <div className="px-4 py-3 text-xs text-[#7E97AC]">No recent activity</div>
        )}
        {notifications.map((n, i) => (
          <a
            key={n.id || i}
            href={n.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3 px-4 py-3 border-b border-[#E8F3FC] hover:bg-[#E8F3FC] transition-colors"
          >
            <div className="mt-0.5 text-[#3E8ED9] shrink-0">
              <NotificationIcon type={n.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wide text-[#3E8ED9] font-semibold">
                {n.platform} · {n.repo} · {n.relTime}
              </div>
              <div className="mt-1 text-xs text-[#1F2E3B] leading-snug break-words">
                {n.message}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Taskbar({
  theme,
  openWindows,
  onIconClick,
  onSearchOpen,
  onCloseWindow,
  onOpenApp,
}) {
  const [time, setTime] = useState(new Date());
  const [battery, setBattery] = useState(87);
  const [startOpen, setStartOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifLoading, setNotifLoading] = useState(false);
  const [hasUnseen, setHasUnseen] = useState(false);

  const startWrapRef = useRef(null);
  const calendarRef = useRef(null);
  const notifWrapRef = useRef(null);
  const notifBtnRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const b = setInterval(() => {
      setBattery((prev) => (prev <= BATTERY_FLOOR ? 100 : prev - 1));
    }, BATTERY_TICK_MS);
    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    if (!startOpen) return;
    const onClick = (e) => {
      if (startWrapRef.current && !startWrapRef.current.contains(e.target)) {
        setStartOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [startOpen]);

  useEffect(() => {
    if (!calendarOpen) return;
    const onClick = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setCalendarOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [calendarOpen]);

  useEffect(() => {
    if (!notifOpen) return;
    const onClick = (e) => {
      const inPanel = notifWrapRef.current && notifWrapRef.current.contains(e.target);
      const inBtn = notifBtnRef.current && notifBtnRef.current.contains(e.target);
      if (!inPanel && !inBtn) setNotifOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [notifOpen]);

  const loadNotifications = async (forceRefresh = false) => {
    const items = await loadActivityFeed(setNotifLoading, forceRefresh);
    setNotifications(items);
    return items;
  };

  useEffect(() => {
    loadNotifications().then((items) => {
      try {
        const lastSeen = localStorage.getItem(NOTIF_SEEN_KEY);
        const latest = items?.[0]?.date;
        if (latest && latest !== lastSeen) setHasUnseen(true);
      } catch {
        // storage unavailable
      }
    });
  }, []);

  const toggleNotifications = () => {
    const next = !notifOpen;
    setNotifOpen(next);
    if (next) {
      setHasUnseen(false);
      loadNotifications().then((items) => {
        try {
          if (items?.[0]?.date) {
            localStorage.setItem(NOTIF_SEEN_KEY, items[0].date);
          }
        } catch {
          // ignore
        }
      });
    }
  };

  return (
    <>
      <div
        className="absolute bottom-0 left-0 right-0 h-11 border-t flex items-center justify-between px-3 z-[100] transition-colors duration-[2200ms]"
        style={{
          "--taskbar-border": theme.border,
          "--taskbar-text": theme.text,
          "--taskbar-muted": theme.muted,
          "--taskbar-accent": theme.accent,
          "--taskbar-hover": theme.hover,
          backgroundColor: theme.surface,
          borderColor: theme.border,
          color: theme.text,
        }}
      >
        <div className="flex items-center gap-2 relative min-w-0">
          <WeatherWidget theme={theme} />

          <div className="w-px h-5 bg-[var(--taskbar-border)] mx-0.5 shrink-0" />

          <div ref={startWrapRef} className="relative">
            <button
              onClick={() => setStartOpen((s) => !s)}
              className={`flex items-center justify-center w-7 h-7 rounded-md border transition-colors ${
                startOpen
                  ? "border-[var(--taskbar-accent)] text-[var(--taskbar-accent)] bg-[var(--taskbar-hover)]"
                  : "border-[var(--taskbar-border)] text-[var(--taskbar-text)] hover:border-[var(--taskbar-accent)] hover:text-[var(--taskbar-accent)]"
              }`}
              aria-label="Start menu"
              title="Applications"
            >
              <StartIcon className="w-3.5 h-3.5" />
            </button>

            {startOpen && (
              <div className="absolute bottom-11 left-0 w-60 bg-white border border-[#CFE3F2] rounded-lg shadow-xl overflow-hidden z-[160]">
                <div className="px-3 py-2 text-[11px] tracking-wide text-[#7E97AC] border-b border-[#CFE3F2]">
                  Applications
                </div>
                <div className="max-h-80 overflow-auto py-1">
                  {apps.map((app) => (
                    <button
                      key={app.id}
                      onClick={() => {
                        onOpenApp?.(app);
                        setStartOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs text-[#1F2E3B] hover:bg-[#E8F3FC]"
                    >
                      <AppIcon id={app.id} className="w-4 h-4 text-[#3E8ED9]" />
                      <span>{app.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onSearchOpen}
            className="text-xs px-3 py-1 rounded-md border border-[var(--taskbar-border)] text-[var(--taskbar-text)] hover:border-[var(--taskbar-accent)] hover:text-[var(--taskbar-accent)] flex items-center gap-1.5 transition-colors shrink-0"
            title="Search apps & projects (Ctrl+K)"
          >
            <SearchIcon className="w-3 h-3" />
            Search
          </button>

          <div className="w-px h-5 bg-[var(--taskbar-border)] mx-0.5 shrink-0" />

          {PINNED_IDS.map((id) => {
            const app = apps.find((a) => a.id === id);
            if (!app) return null;
            const isOpen = openWindows.some((w) => w.id === id);
            return (
              <button
                key={`pinned-${id}`}
                onClick={() => onOpenApp?.(app)}
                title={app.title}
                aria-label={app.title}
                className={`relative flex items-center justify-center w-7 h-7 rounded-md border transition-colors shrink-0 ${
                  isOpen
                    ? "border-[var(--taskbar-accent)] text-[var(--taskbar-accent)] bg-[var(--taskbar-hover)]"
                    : "border-[var(--taskbar-border)] text-[var(--taskbar-text)] hover:border-[var(--taskbar-accent)] hover:text-[var(--taskbar-accent)]"
                }`}
              >
                <AppIcon id={app.id} className="w-3.5 h-3.5" />
                {isOpen && (
                  <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--taskbar-accent)]" />
                )}
              </button>
            );
          })}

          <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]">
            {openWindows.map((w) => {
              const app = apps.find((a) => a.id === w.id);
              if (!app) return null;
              return (
                <div
                  key={w.id}
                  className={`flex items-center gap-1.5 text-xs pl-2.5 pr-1 py-1 rounded-md border shrink-0 ${
                    w.minimized
                      ? "border-[var(--taskbar-border)] text-[var(--taskbar-muted)]"
                      : "border-[var(--taskbar-accent)] text-[var(--taskbar-text)] bg-[var(--taskbar-hover)]"
                  }`}
                >
                  <button onClick={() => onIconClick(w.id)} className="flex items-center gap-1.5">
                    <AppIcon id={app.id} className="w-3.5 h-3.5" />
                    <span className="max-w-[96px] truncate">{app.title}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseWindow(w.id);
                    }}
                    className="ml-0.5 px-1 rounded text-[#6E8CA0] hover:text-white hover:bg-[#C96A5A]"
                    aria-label={`Close ${app.title}`}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 text-[var(--taskbar-muted)] text-xs relative shrink-0 ml-2">
          <span title="Wi-Fi connected">
            <WifiIcon className="w-3.5 h-3.5" />
          </span>
          <span title={`System battery: ${battery}%`} className="flex items-center gap-1">
            <BatteryIcon level={battery} className="w-4 h-4" />
            {battery}%
          </span>

          <div ref={calendarRef} className="relative">
            <button
              onClick={() => setCalendarOpen((o) => !o)}
              className="flex flex-col items-end leading-tight rounded-md px-1.5 py-0.5 hover:bg-[var(--taskbar-hover)] transition-colors"
            >
              <span>{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              <span className="text-[10px] text-[var(--taskbar-muted)]">
                {time.toLocaleDateString([], { month: "2-digit", day: "2-digit", year: "numeric" })}
              </span>
            </button>
            {calendarOpen && <CalendarPopup date={time} />}
          </div>

          <button
            ref={notifBtnRef}
            onClick={toggleNotifications}
            className="relative flex items-center justify-center w-7 h-7 rounded-md hover:bg-[var(--taskbar-hover)] transition-colors"
            aria-label="Notifications"
            title="Live GitHub & LeetCode activity"
          >
            <BellIcon className="w-3.5 h-3.5" />
            {hasUnseen && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C96A5A] animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {notifOpen && (
        <div ref={notifWrapRef}>
          <NotificationPanel
            notifications={notifications}
            loading={notifLoading}
            onRefresh={() => loadNotifications(true)}
          />
        </div>
      )}
    </>
  );
}
