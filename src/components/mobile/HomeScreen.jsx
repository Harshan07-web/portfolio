import { useRef, useState } from "react";
import { apps } from "../../Data/apps";
import { ABOUT_HIGHLIGHTS, CORE_TAGS, PROFILE } from "../../Data/profile";
import { AppIcon, SearchIcon, NotificationIcon } from "../Icons";

const DOCK_IDS = ["projects", "resume", "terminal", "github"];

function AppTile({ app, onOpen, showLabel = true }) {
  return (
    <button
      onClick={() => onOpen(app)}
      aria-label={app.title}
      className="flex flex-col items-center gap-1.5 min-w-0 active:scale-90 transition-transform duration-150"
    >
      <span className="w-[56px] h-[56px] rounded-2xl bg-white/65 backdrop-blur-md border border-[#CFE3F2]/80 shadow-sm flex items-center justify-center">
        <AppIcon id={app.id} className="w-6 h-6 text-[#24384A]" />
      </span>
      {showLabel && (
        <span className="text-[11px] leading-tight text-[#1F2E3B] text-center">{app.title}</span>
      )}
    </button>
  );
}

export default function HomeScreen({ onOpen, onSearch, latest, onOpenFeed }) {
  const scroller = useRef(null);
  const [page, setPage] = useState(0);

  const gridApps = apps.filter((a) => !DOCK_IDS.includes(a.id));
  const dockApps = DOCK_IDS.map((id) => apps.find((a) => a.id === id)).filter(Boolean);

  const onScroll = (e) => {
    const el = e.currentTarget;
    if (el.clientWidth > 0) {
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    }
  };
  const goTo = (i) => {
    const el = scroller.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const aboutApp = apps.find((a) => a.id === "about");

  return (
    <div
      className="absolute inset-0 flex flex-col z-10"
      style={{ paddingTop: "calc(44px + env(safe-area-inset-top, 0px))" }}
    >
      {/* Swipeable home pages */}
      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Page 1: identity + apps */}
        <section className="w-full shrink-0 snap-center overflow-y-auto px-5 pb-2">
          <div className="pt-3 pb-4 mb-5 border-b border-[#3E8ED9]/20">
            <h1 className="text-4xl font-medium text-[#24384A] tracking-tighter">
              {PROFILE.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <p className="text-[10px] text-[#3E8ED9] font-mono uppercase tracking-widest">
                {PROFILE.role}
              </p>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3E8ED9] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3E8ED9]" />
                </span>
                <span className="text-[9px] font-mono text-[#6E8CA0] tracking-wider">
                  SYSTEM_ONLINE
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-x-2 gap-y-4">
            {gridApps.map((app) => (
              <AppTile key={app.id} app={app} onOpen={onOpen} />
            ))}
          </div>

          {/* Latest activity widget */}
          {latest && (
            <button
              onClick={onOpenFeed}
              className="mt-6 w-full text-left bg-white/45 border border-[#CFE3F2]/80 p-3.5 rounded-xl backdrop-blur-md shadow-sm active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[10px] font-mono text-[#3E8ED9] uppercase tracking-wider">
                  Latest activity
                </h3>
                <span className="text-[9px] font-mono text-[#3E8ED9] bg-[#3E8ED9]/10 px-2 py-0.5 rounded">
                  LIVE
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[#3E8ED9] shrink-0">
                  <NotificationIcon type={latest.icon} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wide text-[#6E8CA0]">
                    {latest.platform} · {latest.repo} · {latest.relTime}
                  </div>
                  <div className="mt-1 text-xs text-[#1F2E3B] leading-snug break-words">
                    {latest.message}
                  </div>
                </div>
              </div>
            </button>
          )}
        </section>

        {/* Page 2: about widgets */}
        <section className="w-full shrink-0 snap-center overflow-y-auto px-5 pb-2">
          <div className="pt-3 pb-4 mb-4 border-b border-[#3E8ED9]/20">
            <p className="text-[10px] font-mono text-[#3E8ED9] uppercase tracking-widest">About</p>
            <h2 className="mt-1 text-2xl font-medium text-[#24384A] tracking-tight">
              What I&apos;m building
            </h2>
          </div>

          <div className="space-y-3">
            {ABOUT_HIGHLIGHTS.map((c) => (
              <div
                key={c.title}
                className="bg-white/45 border border-[#CFE3F2]/80 p-4 rounded-xl backdrop-blur-md shadow-sm"
              >
                <h3 className="text-[10px] font-mono text-[#3E8ED9] mb-2 uppercase tracking-wider">
                  {c.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#3C5A6E]">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CORE_TAGS.slice(0, 8).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#3E8ED9]/5 border border-[#3E8ED9]/20 rounded-md text-[10px] text-[#3E8ED9] font-mono tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          {aboutApp && (
            <button
              onClick={() => onOpen(aboutApp)}
              className="mt-5 w-full border border-[#3E8ED9] text-[#3E8ED9] rounded-full py-2.5 text-xs tracking-wide active:bg-[#3E8ED9] active:text-white transition-colors"
            >
              Read full profile &amp; experience
            </button>
          )}
        </section>
      </div>

      {/* Page dots */}
      <div className="flex justify-center gap-1.5 py-2">
        {[0, 1].map((i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Page ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              page === i ? "w-4 bg-[#3E8ED9]" : "w-1.5 bg-[#3E8ED9]/30"
            }`}
          />
        ))}
      </div>

      {/* Search pill */}
      <div className="flex justify-center pb-3">
        <button
          onClick={onSearch}
          className="flex items-center gap-1.5 text-xs px-5 py-2 rounded-full border border-[#CFE3F2] bg-white/60 backdrop-blur-md text-[#24384A] active:border-[#3E8ED9] active:text-[#3E8ED9] transition-colors"
        >
          <SearchIcon className="w-3 h-3" />
          Search
        </button>
      </div>

      {/* Dock */}
      <div
        className="mx-4 rounded-[28px] bg-white/65 backdrop-blur-xl border border-[#CFE3F2] shadow-lg px-3 py-3 flex justify-around"
        style={{ marginBottom: "max(12px, env(safe-area-inset-bottom, 0px))" }}
      >
        {dockApps.map((app) => (
          <AppTile key={app.id} app={app} onOpen={onOpen} showLabel={false} />
        ))}
      </div>
    </div>
  );
}
