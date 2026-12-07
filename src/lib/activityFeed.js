import { LEETCODE_STATS, PROFILE } from "../Data/profile";

const GITHUB_USER = PROFILE.handle;
const NOTIF_CACHE_KEY = "activity-feed-cache-v3";
const NOTIF_CACHE_TTL = 10 * 60 * 1000;
export const NOTIF_SEEN_KEY = "activity-feed-last-seen";

function relativeTime(dateStr) {
  const ts = new Date(dateStr).getTime();
  if (Number.isNaN(ts)) return "recent";
  const diffMs = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

const VERIFIED_FALLBACK_ITEMS = [
  {
    id: "gh-rx-block",
    icon: "repo",
    platform: "GitHub",
    message: "Hybrid smart-contract & FastAPI medicine traceability",
    repo: "Rx-Block",
    url: "https://github.com/Harshan07-web/Rx-Block",
    date: "2026-12-06T06:04:17Z",
  },
  {
    id: "gh-vuln-platform",
    icon: "repo",
    platform: "GitHub",
    message: "NVD, CISA KEV & EPSS ingestion schema exploration",
    repo: "centralized_vulnerability_platform",
    url: "https://github.com/Harshan07-web/centralized_vulnerability_platform",
    date: "2026-11-20T14:08:19Z",
  },
  {
    id: "gh-futhommie",
    icon: "repo",
    platform: "GitHub",
    message: "Top 5 leagues ETL pipeline & live Vercel dashboard",
    repo: "FutHommie",
    url: "https://github.com/Harshan07-web/FutHommie",
    date: "2026-11-03T15:12:32Z",
  },
];

function mapEventsToItems(events) {
  const repoLabel = (name) => name.replace(`${GITHUB_USER}/`, "");

  return (Array.isArray(events) ? events : []).flatMap((e) => {
    switch (e.type) {
      case "PushEvent": {
        const commits = e.payload?.commits;
        if (Array.isArray(commits) && commits.length > 0) {
          return commits.map((c) => ({
            id: c.sha,
            icon: "push",
            platform: "GitHub",
            message: c.message.split("\n")[0],
            repo: repoLabel(e.repo.name),
            url: `https://github.com/${e.repo.name}/commit/${c.sha}`,
            date: e.created_at,
          }));
        }
        const branch = (e.payload?.ref || "").replace("refs/heads/", "");
        const head = e.payload?.head;
        if (!head) return [];
        return [
          {
            id: `push-${e.id}`,
            icon: "push",
            platform: "GitHub",
            message: `Pushed to ${branch || "main"}`,
            repo: repoLabel(e.repo.name),
            url: `https://github.com/${e.repo.name}/commit/${head}`,
            date: e.created_at,
          },
        ];
      }
      case "PullRequestEvent":
        return [
          {
            id: e.id,
            icon: "merge",
            platform: "GitHub",
            message: `${e.payload.action} PR: ${e.payload.pull_request.title}`,
            repo: repoLabel(e.repo.name),
            url: e.payload.pull_request.html_url,
            date: e.created_at,
          },
        ];
      case "PullRequestReviewEvent":
        return [
          {
            id: e.id,
            icon: "review",
            platform: "GitHub",
            message: `Reviewed PR: ${e.payload.pull_request.title}`,
            repo: repoLabel(e.repo.name),
            url: e.payload.pull_request.html_url,
            date: e.created_at,
          },
        ];
      case "IssuesEvent":
        return [
          {
            id: e.id,
            icon: "issue",
            platform: "GitHub",
            message: `${e.payload.action} issue: ${e.payload.issue.title}`,
            repo: repoLabel(e.repo.name),
            url: e.payload.issue.html_url,
            date: e.created_at,
          },
        ];
      case "IssueCommentEvent":
        return [
          {
            id: e.id,
            icon: "comment",
            platform: "GitHub",
            message: `Commented on: ${e.payload.issue.title}`,
            repo: repoLabel(e.repo.name),
            url: e.payload.comment.html_url,
            date: e.created_at,
          },
        ];
      case "CreateEvent": {
        const refType = e.payload?.ref_type;
        if (refType === "repository") {
          return [
            {
              id: e.id,
              icon: "create-repo",
              platform: "GitHub",
              message: "Created repository",
              repo: repoLabel(e.repo.name),
              url: `https://github.com/${e.repo.name}`,
              date: e.created_at,
            },
          ];
        }
        if (refType === "branch" || refType === "tag") {
          return [
            {
              id: e.id,
              icon: "branch",
              platform: "GitHub",
              message: `Created ${refType}: ${e.payload?.ref}`,
              repo: repoLabel(e.repo.name),
              url: `https://github.com/${e.repo.name}/tree/${e.payload?.ref}`,
              date: e.created_at,
            },
          ];
        }
        return [];
      }
      case "ForkEvent":
        return [
          {
            id: e.id,
            icon: "fork",
            platform: "GitHub",
            message: "Forked repository",
            repo: repoLabel(e.repo.name),
            url: e.payload?.forkee?.html_url || `https://github.com/${e.repo.name}`,
            date: e.created_at,
          },
        ];
      case "WatchEvent":
        return [
          {
            id: e.id,
            icon: "star",
            platform: "GitHub",
            message: "Starred repository",
            repo: repoLabel(e.repo.name),
            url: `https://github.com/${e.repo.name}`,
            date: e.created_at,
          },
        ];
      case "ReleaseEvent":
        return [
          {
            id: e.id,
            icon: "release",
            platform: "GitHub",
            message: `Published release: ${e.payload?.release?.tag_name || ""}`,
            repo: repoLabel(e.repo.name),
            url: e.payload?.release?.html_url || `https://github.com/${e.repo.name}`,
            date: e.created_at,
          },
        ];
      default:
        return [];
    }
  });
}

export async function loadActivityFeed(setLoading = () => {}, forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(NOTIF_CACHE_KEY) || "null");
      if (cached && Date.now() - cached.fetchedAt < NOTIF_CACHE_TTL) {
        return cached.items;
      }
    } catch {
      // ignore bad cache
    }
  }

  setLoading(true);
  let ghItems = [];

  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=20`);
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status}`);
    }
    const events = await res.json();
    ghItems = mapEventsToItems(events);

    if (ghItems.length < 3) {
      const reposRes = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=6`
      );
      if (reposRes.ok) {
        const repos = await reposRes.json();
        const repoItems = (Array.isArray(repos) ? repos : [])
          .filter((r) => !r.fork)
          .map((r) => ({
            id: `repo-${r.id}`,
            icon: "repo",
            platform: "GitHub",
            message: r.description || `Updated ${r.name}`,
            repo: r.name,
            url: r.html_url,
            date: r.pushed_at,
          }));
        ghItems = [...ghItems, ...repoItems];
      }
    }
  } catch {
    ghItems = VERIFIED_FALLBACK_ITEMS;
  }

  if (ghItems.length === 0) {
    ghItems = VERIFIED_FALLBACK_ITEMS;
  }

  const verifiedLeetCodeItems = LEETCODE_STATS.recentSolved.slice(0, 2).map((prob, idx) => ({
    id: `lc-verified-${prob.slug}`,
    icon: "leetcode",
    platform: "LeetCode",
    message: `Accepted: ${prob.title} (${prob.topic})`,
    repo: `${LEETCODE_STATS.username} · ${LEETCODE_STATS.totalSolved} solved`,
    url: `https://leetcode.com/problems/${prob.slug}/`,
    date: new Date(Date.now() - (idx + 1) * 1000 * 60 * 60 * 24).toISOString(),
  }));

  const deduped = [];
  const seenIds = new Set();
  for (const item of [...ghItems, ...verifiedLeetCodeItems]) {
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      deduped.push(item);
    }
  }

  const allItems = deduped
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((item) => ({ ...item, relTime: relativeTime(item.date) }))
    .slice(0, 18);

  try {
    localStorage.setItem(
      NOTIF_CACHE_KEY,
      JSON.stringify({ fetchedAt: Date.now(), items: allItems })
    );
  } catch {
    // storage unavailable
  }

  setLoading(false);
  return allItems;
}
