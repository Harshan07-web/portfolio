import { useState } from "react";
import { PROFILE } from "../../Data/profile";
import { ActionIcon } from "../Icons";

export default function ContactApp() {
  const [copiedField, setCopiedField] = useState(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // clipboard blocked
    }
  };

  const openDraft = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (subject.trim()) params.set("subject", subject.trim());
    if (message.trim()) params.set("body", message.trim());
    const qs = params.toString();
    window.location.href = `mailto:${PROFILE.email}${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="space-y-4 text-xs">
      <div>
        <p className="text-[#58748A]">
          Direct channels — open to software, data engineering, and AI/ML roles or project
          collaborations.
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#CFE3F2] bg-[#E8F3FC]/40">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2.5 text-[#1F2E3B] hover:text-[#3E8ED9] min-w-0"
          >
            <span className="text-[10px] bg-white border border-[#CFE3F2] px-2 py-0.5 rounded shrink-0">
              MAIL
            </span>
            <span className="truncate">{PROFILE.email}</span>
          </a>
          <button
            onClick={() => copyValue("email", PROFILE.email)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] border border-[#CFE3F2] bg-white text-[#58748A] hover:text-[#3E8ED9] shrink-0 cursor-pointer"
          >
            <ActionIcon kind={copiedField === "email" ? "check" : "copy"} className="w-3 h-3" />
            {copiedField === "email" ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#CFE3F2] bg-[#E8F3FC]/40">
          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 text-[#1F2E3B] hover:text-[#3E8ED9] min-w-0"
          >
            <span className="text-[10px] bg-white border border-[#CFE3F2] px-2 py-0.5 rounded shrink-0">
              TEL
            </span>
            <span>{PROFILE.phone}</span>
          </a>
          <button
            onClick={() => copyValue("phone", PROFILE.phone)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] border border-[#CFE3F2] bg-white text-[#58748A] hover:text-[#3E8ED9] shrink-0 cursor-pointer"
          >
            <ActionIcon kind={copiedField === "phone" ? "check" : "copy"} className="w-3 h-3" />
            {copiedField === "phone" ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#CFE3F2] bg-white hover:border-[#3E8ED9] text-[#1F2E3B] hover:text-[#3E8ED9] transition-colors"
        >
          <span>GitHub</span>
          <ActionIcon kind="external" className="w-3 h-3" />
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#CFE3F2] bg-white hover:border-[#3E8ED9] text-[#1F2E3B] hover:text-[#3E8ED9] transition-colors"
        >
          <span>LinkedIn</span>
          <ActionIcon kind="external" className="w-3 h-3" />
        </a>
        <a
          href={PROFILE.leetcode}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#CFE3F2] bg-white hover:border-[#3E8ED9] text-[#1F2E3B] hover:text-[#3E8ED9] transition-colors"
        >
          <span>LeetCode</span>
          <ActionIcon kind="external" className="w-3 h-3" />
        </a>
      </div>

      {/* Quick Mail Draft */}
      <form onSubmit={openDraft} className="border-t border-[#E8F3FC] pt-3 space-y-2.5">
        <div className="text-[10px] uppercase tracking-wider text-[#3E8ED9]">
          Quick Email Draft
        </div>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject (e.g. Internship / Backend Role)"
          className="w-full px-3 py-2 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] placeholder-[#7E97AC] outline-none focus:border-[#3E8ED9]"
        />
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a note..."
          className="w-full px-3 py-2 rounded-md border border-[#CFE3F2] bg-white text-[#1F2E3B] placeholder-[#7E97AC] outline-none focus:border-[#3E8ED9] resize-none"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-[#3E8ED9] text-white hover:bg-[#2E7AC2] transition-colors cursor-pointer"
        >
          Open in Mail Client
        </button>
      </form>
    </div>
  );
}
