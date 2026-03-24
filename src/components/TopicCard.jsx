import ProblemRow from "./ProblemRow";

export default function TopicCard({
  topic,
  topicIndex,
  isOpen,
  onToggleExpand,
  checked,
  onToggleProblem,
  filter,
}) {
  const visibleProblems =
    filter === "All"
      ? topic.problems
      : topic.problems.filter((p) => p.difficulty === filter);

  if (visibleProblems.length === 0) return null;

  const solvedCount = topic.problems.filter(
    (_, pi) => checked[`${topicIndex}-${pi}`]
  ).length;

  const totalCount = topic.problems.length;
  const allSolved = solvedCount === totalCount;
  const pct = Math.round((solvedCount / totalCount) * 100);

  return (
    <div
      style={{
        marginBottom: "0.75rem",
        border: `1px solid ${isOpen ? "#232328" : "#1c1c20"}`,
        borderRadius: 8,
        overflow: "hidden",
        transition: "border-color 0.15s",
      }}
    >
      {/* ── Header ── */}
      <div
        className="topic-header"
        onClick={() => onToggleExpand(topicIndex)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) =>
          (e.key === " " || e.key === "Enter") && onToggleExpand(topicIndex)
        }
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "#16161a")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "#111114")
        }
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.75rem 1rem",
          background: "#111114",
          transition: "background 0.15s",
          cursor: "pointer",
          userSelect: "none",
          outline: "none",
        }}
      >
        {/* Left: color dot + topic name */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: topic.color,
              flexShrink: 0,
              boxShadow: isOpen ? `0 0 6px ${topic.color}88` : "none",
              transition: "box-shadow 0.2s",
            }}
          />
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              color: isOpen ? "#eee" : "#999",
              transition: "color 0.15s",
            }}
          >
            {topic.name}
          </span>
        </div>

        {/* Right: count + mini bar + chevron */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              color: allSolved ? "#4ade80" : "#444",
              fontWeight: allSolved ? 600 : 400,
              transition: "color 0.2s",
              minWidth: "2.8rem",
              textAlign: "right",
            }}
          >
            {solvedCount}/{totalCount}
          </span>

          {/* Mini progress bar */}
          <div
            style={{
              width: 48,
              height: 3,
              background: "#1e1e22",
              borderRadius: 2,
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background: allSolved
                  ? "#4ade80"
                  : `linear-gradient(90deg, ${topic.color}99, ${topic.color})`,
                borderRadius: 2,
                transition: "width 0.4s ease",
              }}
            />
          </div>

          {/* Chevron */}
          <span
            style={{
              fontSize: "0.6rem",
              color: "#333",
              display: "inline-block",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          >
            ▼
          </span>
        </div>
      </div>

      {/* ── Problem list ── */}
      {isOpen && (
        <div>
          {visibleProblems.map((problem) => {
            const realIndex = topic.problems.findIndex(
              (p) => p.title === problem.title
            );
            const problemKey = `${topicIndex}-${realIndex}`;

            return (
              <ProblemRow
                key={problemKey}
                problem={problem}
                problemKey={problemKey}
                done={!!checked[problemKey]}
                onToggle={onToggleProblem}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
