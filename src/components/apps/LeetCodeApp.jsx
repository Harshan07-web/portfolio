import { LEETCODE_STATS } from "../../Data/profile";
import { ActionIcon } from "../Icons";

export default function LeetCodeApp() {
  const { totalSolved, easy, medium, hard, activeDays, streak, ranking, recentSolved } =
    LEETCODE_STATS;

  const easyPct = (easy / totalSolved) * 100;
  const medPct = (medium / totalSolved) * 100;
  const hardPct = (hard / totalSolved) * 100;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8F3FC]">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-[#3E8ED9]">
            DSA &amp; Problem Solving
          </div>
          <div className="text-sm font-semibold text-[#1F2E3B] mt-0.5">
            @{LEETCODE_STATS.username}
          </div>
        </div>
        <div className="flex gap-2">
          <a
            href={LEETCODE_STATS.neetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#CFE3F2] text-[#24384A] hover:border-[#3E8ED9] hover:text-[#3E8ED9] transition-colors"
          >
            NeetCode Repo
            <ActionIcon kind="external" className="w-3 h-3" />
          </a>
          <a
            href={LEETCODE_STATS.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#3E8ED9] text-white hover:bg-[#2E7AC2] transition-colors"
          >
            LeetCode
            <ActionIcon kind="external" className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-lg bg-[#E8F3FC]/70 border border-[#CFE3F2]">
          <div className="text-lg font-semibold text-[#1F2E3B]">{totalSolved}</div>
          <div className="text-[10px] text-[#58748A] mt-0.5">Problems Solved</div>
        </div>
        <div className="p-3 rounded-lg bg-[#E8F3FC]/70 border border-[#CFE3F2]">
          <div className="text-lg font-semibold text-[#1F2E3B]">{activeDays}</div>
          <div className="text-[10px] text-[#58748A] mt-0.5">Active Days</div>
        </div>
        <div className="p-3 rounded-lg bg-[#E8F3FC]/70 border border-[#CFE3F2]">
          <div className="text-lg font-semibold text-[#1F2E3B]">{streak}d</div>
          <div className="text-[10px] text-[#58748A] mt-0.5">Current Streak</div>
        </div>
        <div className="p-3 rounded-lg bg-[#E8F3FC]/70 border border-[#CFE3F2]">
          <div className="text-lg font-semibold text-[#1F2E3B]">#{ranking}</div>
          <div className="text-[10px] text-[#58748A] mt-0.5">Global Rank</div>
        </div>
      </div>

      {/* Difficulty Distribution */}
      <div className="p-3.5 rounded-lg border border-[#CFE3F2] bg-white space-y-2.5">
        <div className="flex justify-between text-[11px] text-[#58748A]">
          <span>Difficulty Breakdown</span>
          <span>{LEETCODE_STATS.totalSubmissions} accepted submissions</span>
        </div>
        <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#E8F3FC]">
          <div style={{ width: `${easyPct}%` }} className="bg-[#3B9A6E]" title={`Easy: ${easy}`} />
          <div style={{ width: `${medPct}%` }} className="bg-[#D99B26]" title={`Medium: ${medium}`} />
          <div style={{ width: `${hardPct}%` }} className="bg-[#C96A5A]" title={`Hard: ${hard}`} />
        </div>
        <div className="flex flex-wrap gap-4 text-[11px] text-[#24384A]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3B9A6E]" />
            Easy: <strong>{easy}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#D99B26]" />
            Medium: <strong>{medium}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C96A5A]" />
            Hard: <strong>{hard}</strong>
          </span>
        </div>
      </div>

      {/* Recent Verified Accepted Problems */}
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#3E8ED9] mb-2">
          Recent Accepted Submissions
        </div>
        <div className="border border-[#CFE3F2] rounded-lg divide-y divide-[#E8F3FC] bg-white">
          {recentSolved.map((prob) => (
            <a
              key={prob.slug}
              href={`https://leetcode.com/problems/${prob.slug}/`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 px-3 py-2 hover:bg-[#E8F3FC]/60 transition-colors"
            >
              <span className="text-[#1F2E3B] truncate">{prob.title}</span>
              <span className="text-[10px] text-[#58748A] bg-[#E8F3FC] px-2 py-0.5 rounded shrink-0">
                {prob.topic}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
