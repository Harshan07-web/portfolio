import { useState } from "react";
import { ActionIcon } from "../Icons";

const PAGES = [
  {
    id: "futhommie",
    label: "FutHommie",
    url: "https://futhommie.vercel.app/",
    externalUrl: "https://futhommie.vercel.app/",
    subtitle: "Top 5 European Football Data Platform · React + FastAPI + MySQL",
    endpoints: [
      {
        path: "GET /api/v1/standings?league=PL&season=2024",
        status: "200 OK",
        payload: `{
  "league": "Premier League",
  "pipeline": "API-Football -> transform.py -> Railway MySQL",
  "schedule": "GitHub Actions cron",
  "rows": 20,
  "views": ["overall", "home", "away"]
}`,
      },
      {
        path: "GET /api/v1/health",
        status: "200 OK",
        payload: `{
  "status": "healthy",
  "database": "mysql+sqlalchemy",
  "frontend": "https://futhommie.vercel.app/"
}`,
      },
    ],
  },
  {
    id: "counterfactual",
    label: "Counterfactual IQ",
    url: "local://counterfactual-football-iq",
    externalUrl: "https://github.com/Harshan07-web/counterfactual_football_intelligence",
    subtitle: "StatsBomb 360° Freeze-Frame Player Decision Evaluator",
    endpoints: [
      {
        path: "EVAL /decision/sequence/8472",
        status: "ANALYZED",
        payload: `{
  "actual_action": "Lateral Pass (value: +0.021 xT)",
  "counterfactual_1": "Line-Breaking Pass (value: +0.068 xT)",
  "counterfactual_2": "Progressive Carry (value: +0.044 xT)",
  "context": "3 defenders within 4.5m · 360 freeze frame matched"
}`,
      },
    ],
  },
  {
    id: "rxblock",
    label: "Rx-Block",
    url: "local://rx-block-traceability",
    externalUrl: "https://github.com/Harshan07-web/Rx-Block",
    subtitle: "Hybrid Smart-Contract + FastAPI Pharmaceutical Supply Chain",
    endpoints: [
      {
        path: "VERIFY /batch/RX-2026-091/strip-04",
        status: "VERIFIED",
        payload: `{
  "state": "PHARMACY_DISPENSED",
  "chain": ["Manufacturer Genesis", "Distributor Handoff", "Retail Pharmacy"],
  "on_chain_hash": "0x94c8...e71b",
  "tamper_check": "PASS"
}`,
      },
    ],
  },
  {
    id: "vuln",
    label: "Vuln Intel",
    url: "local://centralized-vuln-platform",
    externalUrl: "https://github.com/Harshan07-web/centralized_vulnerability_platform",
    subtitle: "NVD, CISA KEV, FIRST EPSS & OSV Ingestion Explorer",
    endpoints: [
      {
        path: "INGEST /advisories/normalized",
        status: "SCHEMA",
        payload: `{
  "sources": ["NVD API", "CISA KEV", "FIRST EPSS", "OSV"],
  "pipeline": "Collect -> Validate -> Deduplicate -> Enrich",
  "planned_store": "PostgreSQL + Django REST API"
}`,
      },
    ],
  },
];

export default function BrowserApp() {
  const [activeId, setActiveId] = useState(PAGES[0].id);
  const [endpointIdx, setEndpointIdx] = useState(0);

  const page = PAGES.find((p) => p.id === activeId) || PAGES[0];
  const endpoint = page.endpoints[endpointIdx] || page.endpoints[0];

  const selectPage = (id) => {
    setActiveId(id);
    setEndpointIdx(0);
  };

  return (
    <div className="w-full h-full flex flex-col gap-3 text-xs">
      {/* Bookmark Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {PAGES.map((p) => (
          <button
            key={p.id}
            onClick={() => selectPage(p.id)}
            className={`px-2.5 py-1 rounded-md border text-[11px] transition-colors cursor-pointer ${
              p.id === activeId
                ? "bg-[#3E8ED9] text-white border-[#3E8ED9]"
                : "bg-white text-[#58748A] border-[#CFE3F2] hover:border-[#3E8ED9]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Address Bar */}
      <div className="flex items-center justify-between gap-2 bg-[#E8F3FC] border border-[#CFE3F2] px-3 py-2 rounded-md">
        <span className="font-mono text-[11px] text-[#24384A] truncate">{page.url}</span>
        <a
          href={page.externalUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-[#3E8ED9] hover:underline shrink-0"
        >
          Open
          <ActionIcon kind="external" className="w-3 h-3" />
        </a>
      </div>

      {/* Content Viewport */}
      <div className="flex-1 min-h-0 border border-[#CFE3F2] rounded-lg p-3.5 bg-white flex flex-col gap-3 overflow-auto">
        <div>
          <div className="text-sm font-semibold text-[#1F2E3B]">{page.label}</div>
          <div className="text-[11px] text-[#58748A] mt-0.5">{page.subtitle}</div>
        </div>

        {page.endpoints.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {page.endpoints.map((ep, idx) => (
              <button
                key={ep.path}
                onClick={() => setEndpointIdx(idx)}
                className={`px-2 py-1 rounded text-[10px] border transition-colors cursor-pointer ${
                  idx === endpointIdx
                    ? "border-[#3E8ED9] bg-[#E8F3FC] text-[#1F2E3B]"
                    : "border-[#CFE3F2] text-[#58748A] hover:border-[#3E8ED9]"
                }`}
              >
                {ep.path}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-[10px] px-2.5 py-1.5 rounded bg-[#17232D] text-[#D6EAF7]">
          <span className="truncate">{endpoint.path}</span>
          <span className="text-[#5FB5E8] shrink-0 ml-2">{endpoint.status}</span>
        </div>

        <pre className="flex-1 rounded-md bg-[#17232D] text-[#D6EAF7] p-3 text-[11px] leading-relaxed overflow-auto font-mono">
          {endpoint.payload}
        </pre>
      </div>
    </div>
  );
}
