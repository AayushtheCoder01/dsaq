import { useCallback } from "react";
import { topics } from "./data/topics";
import { useLocalStorage } from "./hooks/useLocalStorage";
import ProgressBar from "./components/ProgressBar";
import FilterBar from "./components/FilterBar";
import TopicCard from "./components/TopicCard";

const DIFF_COLORS = {
  Easy: "#4ade80",
  Medium: "#facc15",
  Hard: "#f87171",
};

export default function App() {
  // ── Persistent state (all synced to localStorage) ─────────────────────────
  const [checked, setChecked] = useLocalStorage("dsa-checked", {});
  const [expanded, setExpanded] = useLocalStorage("dsa-expanded", { 0: true });
  const [filter, setFilter] = useLocalStorage("dsa-filter", "All");

  // ── Handlers ───────────────────────────────────────────────────────────────
  const toggleProblem = useCallback(
    (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] })),
    [setChecked],
  );

  const toggleExpand = useCallback(
    (i) => setExpanded((prev) => ({ ...prev, [i]: !prev[i] })),
    [setExpanded],
  );

  const expandAll = () => {
    const all = {};
    topics.forEach((_, i) => (all[i] = true));
    setExpanded(all);
  };

  const collapseAll = () => setExpanded({});

  const resetProgress = () => {
    if (window.confirm("Reset all progress? This cannot be undone.")) {
      setChecked({});
    }
  };

  // ── Stats ──────────────────────────────────────────────────────────────────
  const totalProblems = topics.reduce((s, t) => s + t.problems.length, 0);
  const solvedCount = Object.values(checked).filter(Boolean).length;

  const statsByDifficulty = ["Easy", "Medium", "Hard"].map((diff) => {
    const total = topics.reduce(
      (s, t) => s + t.problems.filter((p) => p.difficulty === diff).length,
      0,
    );
    const solved = topics.reduce((s, t, ti) => {
      return (
        s +
        t.problems.filter(
          (p, pi) => p.difficulty === diff && checked[`${ti}-${pi}`],
        ).length
      );
    }, 0);
    return { diff, solved, total };
  });

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .problem-row:hover { background: #1a1a1e !important; }
        .icon-btn:hover { color: #ccc !important; border-color: #333 !important; }
        .reset-btn:hover { color: #f87171 !important; border-color: #3a1818 !important; }
      `}</style>

      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* ── Header ── */}
        <header style={{ marginBottom: "2rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.75rem",
              marginBottom: "0.2rem",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "1.6rem",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#fff",
              }}
            >
              DSA Practice
            </h1>
            <span
              style={{ fontSize: "0.8rem", color: "#444", fontWeight: 400 }}
            >
              / leetcode tracker
            </span>
          </div>

          <p
            style={{
              fontSize: "0.72rem",
              color: "#2e2e38",
              marginBottom: "1.5rem",
            }}
          >
            progress saves automatically in your browser
          </p>

          {/* Overall progress bar */}
          <ProgressBar solved={solvedCount} total={totalProblems} />

          {/* Difficulty breakdown */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              marginBottom: "1.25rem",
              flexWrap: "wrap",
            }}
          >
            {statsByDifficulty.map(({ diff, solved, total }) => (
              <div
                key={diff}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.7rem",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: DIFF_COLORS[diff],
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "#444" }}>{diff}</span>
                <span style={{ color: DIFF_COLORS[diff], fontWeight: 600 }}>
                  {solved}
                </span>
                <span style={{ color: "#2a2a30" }}>/ {total}</span>
              </div>
            ))}
          </div>

          {/* Filter bar + action buttons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <FilterBar filter={filter} setFilter={setFilter} />

            <div style={{ display: "flex", gap: "0.4rem" }}>
              {[
                { label: "expand all", fn: expandAll, cls: "icon-btn" },
                { label: "collapse all", fn: collapseAll, cls: "icon-btn" },
              ].map(({ label, fn, cls }) => (
                <button
                  key={label}
                  className={cls}
                  onClick={fn}
                  style={{
                    padding: "0.3rem 0.6rem",
                    borderRadius: 4,
                    border: "1px solid #1e1e22",
                    fontSize: "0.68rem",
                    fontFamily: "inherit",
                    cursor: "pointer",
                    background: "transparent",
                    color: "#444",
                    transition: "all 0.15s",
                  }}
                >
                  {label}
                </button>
              ))}
              <button
                className="reset-btn"
                onClick={resetProgress}
                style={{
                  padding: "0.3rem 0.6rem",
                  borderRadius: 4,
                  border: "1px solid #2a1a1a",
                  fontSize: "0.68rem",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  background: "transparent",
                  color: "#3a2020",
                  transition: "all 0.15s",
                }}
              >
                reset
              </button>
            </div>
          </div>
        </header>

        {/* ── Topic cards ── */}
        <main>
          {topics.map((topic, topicIndex) => (
            <TopicCard
              key={topic.name}
              topic={topic}
              topicIndex={topicIndex}
              isOpen={!!expanded[topicIndex]}
              onToggleExpand={toggleExpand}
              checked={checked}
              onToggleProblem={toggleProblem}
              filter={filter}
            />
          ))}
        </main>

        {/* ── Footer ── */}
        <footer
          style={{
            textAlign: "center",
            marginTop: "3rem",
            fontSize: "0.65rem",
            color: "#222226",
            lineHeight: 2,
          }}
        >
          <p>click a problem title to open it on leetcode</p>
          <p>
            check the box once you have solved it · progress saves automatically
          </p>
        </footer>
      </div>
    </div>
  );
}
