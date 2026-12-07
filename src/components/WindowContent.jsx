import { contributions } from "../Data/apps";
import { AWARDS_AND_LEADERSHIP, CERTIFICATES, HACKATHONS } from "../Data/profile";
import { ActionIcon, AppIcon } from "./Icons";
import Terminal from "./Terminal";
import AboutApp from "./apps/AboutApp";
import ProjectsApp from "./apps/ProjectsApp";
import ResumeApp from "./apps/ResumeApp";
import LeetCodeApp from "./apps/LeetCodeApp";
import ContactApp from "./apps/ContactApp";
import BrowserApp from "./apps/BrowserApp";
import LofiPlayer from "./apps/LofiPlayer";
import SettingsApp from "./apps/SettingsApp";
import TrashApp from "./apps/TrashApp";

export default function WindowContent({ appId, onOpenApp, settings }) {
  switch (appId) {
    case "terminal":
      return <Terminal onOpenApp={onOpenApp} />;

    case "about":
      return <AboutApp onOpenApp={onOpenApp} />;

    case "projects":
      return <ProjectsApp />;

    case "resume":
      return <ResumeApp />;

    case "leetcode":
      return <LeetCodeApp />;

    case "contact":
      return <ContactApp />;

    case "browser":
      return <BrowserApp />;

    case "music":
      return <LofiPlayer />;

    case "settings":
      return <SettingsApp settings={settings} />;

    case "trash":
      return <TrashApp />;

    case "certificates":
      return (
        <div className="space-y-2.5 text-sm text-[#24384A]">
          {CERTIFICATES.map((c) => (
            <div
              key={`${c.title}-${c.issuer}`}
              className="p-3 border border-[#CFE3F2] rounded-lg bg-white hover:border-[#3E8ED9] transition-colors"
            >
              <div className="font-medium text-xs text-[#1F2E3B]">{c.title}</div>
              <div className="text-[11px] text-[#7E97AC] mt-1">{c.issuer}</div>
            </div>
          ))}
        </div>
      );

    case "hackathons":
      return (
        <div className="space-y-2.5 font-mono text-xs">
          {HACKATHONS.map((h) => (
            <div
              key={h.name}
              className="border border-[#CFE3F2] p-3.5 rounded-lg bg-[#E8F3FC]/45 flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-[#1F2E3B] text-sm font-semibold">{h.name}</div>
                <div className="text-[#58748A] text-[11px] mt-1">
                  {h.org} · {h.year}
                </div>
              </div>
              <span className="text-[10px] text-[#3E8ED9] bg-[#3E8ED9]/10 px-2 py-1 rounded shrink-0">
                {h.status}
              </span>
            </div>
          ))}
        </div>
      );

    case "gssoc":
      return (
        <div className="space-y-4 text-xs">
          <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#E8F3FC]/55 border border-[#CFE3F2]">
            <div className="w-10 h-10 bg-white border border-[#CFE3F2] rounded-lg flex items-center justify-center text-[#3E8ED9] shrink-0">
              <AppIcon id="gssoc" className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#1F2E3B] font-semibold text-sm">
                GirlScript Summer of Code 2026
              </h3>
              <p className="text-[#58748A] mt-1 leading-relaxed">
                Open-source contributions across {contributions.length} repositories — shipping
                features, bug fixes, and pull requests.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {contributions.map((c) => (
              <a
                key={c.name}
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="block p-3 border border-[#CFE3F2] rounded-lg bg-white hover:border-[#3E8ED9] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1F2E3B]">{c.name}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#3E8ED9]">
                    {c.upstream}
                    <ActionIcon kind="external" className="w-3 h-3" />
                  </span>
                </div>
                <p className="text-[#58748A] mt-1 leading-relaxed">{c.desc}</p>
              </a>
            ))}
          </div>
        </div>
      );

    case "activities":
      return (
        <div className="space-y-3 text-xs text-[#24384A]">
          <h3 className="text-sm font-semibold border-b border-[#CFE3F2] pb-2">
            Honors, Clubs &amp; Initiatives
          </h3>
          <div className="space-y-2.5">
            {AWARDS_AND_LEADERSHIP.map((item) => (
              <div
                key={item.title}
                className="p-3 rounded-lg border border-[#CFE3F2] bg-white"
              >
                <div className="font-semibold text-[#1F2E3B]">{item.title}</div>
                <div className="text-[11px] text-[#3E8ED9] mt-0.5">{item.org}</div>
                <p className="text-[#58748A] mt-1.5 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
