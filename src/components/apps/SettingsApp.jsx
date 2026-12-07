import { WALLPAPERS } from "../Wallpaper";

export default function SettingsApp({ settings }) {
  const {
    selectedWallpaperId,
    setSelectedWallpaperId,
    autoRotate,
    setAutoRotate,
    showQuickCard,
    setShowQuickCard,
    skipBoot,
    setSkipBoot,
    onResetIcons,
    onReplayIntro,
  } = settings || {};

  return (
    <div className="space-y-5 text-xs">
      {/* System Info */}
      <div className="space-y-2.5 border-b border-[#CFE3F2] pb-4">
        <div className="text-[10px] uppercase tracking-wider text-[#3E8ED9]">System</div>
        <div className="flex justify-between items-center">
          <span className="text-[#1F2E3B] font-medium">OS Build</span>
          <span className="text-[#58748A]">HarshanOS 2.6</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#1F2E3B] font-medium">Languages</span>
          <span className="text-[#58748A]">Tamil / English</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#1F2E3B] font-medium">Region</span>
          <span className="text-[#58748A]">Chennai, India (IST)</span>
        </div>
      </div>

      {/* Wallpaper & Palette */}
      {setSelectedWallpaperId && (
        <div className="space-y-2.5 border-b border-[#CFE3F2] pb-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-[#3E8ED9]">
              Wallpaper &amp; Taskbar Theme
            </span>
            <button
              onClick={() => {
                setSelectedWallpaperId(null);
                setAutoRotate?.(true);
              }}
              className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer ${
                !selectedWallpaperId && autoRotate
                  ? "border-[#3E8ED9] bg-[#E8F3FC] text-[#3E8ED9]"
                  : "border-[#CFE3F2] text-[#58748A]"
              }`}
            >
              Auto-Rotate (45s)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {WALLPAPERS.map((wp) => {
              const active = selectedWallpaperId === wp.id;
              return (
                <button
                  key={wp.id}
                  onClick={() => setSelectedWallpaperId(wp.id)}
                  className={`flex items-center justify-between px-2.5 py-2 rounded-md border text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[#3E8ED9] bg-[#E8F3FC] text-[#1F2E3B]"
                      : "border-[#CFE3F2] bg-white text-[#58748A] hover:border-[#3E8ED9]"
                  }`}
                >
                  <span className="truncate">{wp.name}</span>
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: wp.theme.accent }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Workspace Toggles */}
      <div className="space-y-3">
        <div className="text-[10px] uppercase tracking-wider text-[#3E8ED9]">Workspace</div>

        {setShowQuickCard && (
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[#1F2E3B]">Show Quick Overview Card on Desktop</span>
            <input
              type="checkbox"
              checked={Boolean(showQuickCard)}
              onChange={(e) => setShowQuickCard(e.target.checked)}
              className="accent-[#3E8ED9] w-4 h-4 cursor-pointer"
            />
          </label>
        )}

        {setSkipBoot && (
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-[#1F2E3B]">Skip Boot &amp; Lock Screen on Startup</span>
            <input
              type="checkbox"
              checked={Boolean(skipBoot)}
              onChange={(e) => setSkipBoot(e.target.checked)}
              className="accent-[#3E8ED9] w-4 h-4 cursor-pointer"
            />
          </label>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {onResetIcons && (
            <button
              onClick={onResetIcons}
              className="px-3 py-1.5 rounded-md border border-[#CFE3F2] text-[#24384A] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
            >
              Reset Icon Grid
            </button>
          )}
          {onReplayIntro && (
            <button
              onClick={onReplayIntro}
              className="px-3 py-1.5 rounded-md border border-[#CFE3F2] text-[#24384A] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors cursor-pointer"
            >
              Replay Intro
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
