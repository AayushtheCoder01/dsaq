import { DIFFICULTY_STYLES } from "../data/topics";

export default function ProblemRow({ problem, problemKey, done, onToggle }) {
  const ds = DIFFICULTY_STYLES[problem.difficulty];

  return (
    <div
      className="problem-row"
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0.55rem 1rem",
        borderTop: "1px solid #161618",
        background: done ? "#0f1a0f" : "transparent",
        transition: "background 0.15s",
        gap: "0.75rem",
      }}
    >
      {/* Checkbox */}
      <div
        role="checkbox"
        aria-checked={done}
        tabIndex={0}
        onClick={() => onToggle(problemKey)}
        onKeyDown={(e) =>
          (e.key === " " || e.key === "Enter") && onToggle(problemKey)
        }
        style={{
          width: 16,
          height: 16,
          border: `1.5px solid ${done ? "#4ade80" : "#2e2e34"}`,
          borderRadius: 3,
          background: done ? "#4ade80" : "transparent",
          cursor: "pointer",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s",
          userSelect: "none",
          outline: "none",
        }}
      >
        {done && (
          <span style={{ fontSize: "0.6rem", color: "#000", fontWeight: 700 }}>
            ✓
          </span>
        )}
      </div>

      {/* Problem title link */}
      <a
        href={problem.link}
        target="_blank"
        rel="noreferrer"
        style={{
          flex: 1,
          fontSize: "0.8rem",
          color: done ? "#3d6b3d" : "#bbb",
          textDecoration: done ? "line-through" : "none",
          transition: "color 0.15s",
          wordBreak: "break-word",
        }}
        onMouseEnter={(e) => {
          if (!done) e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          if (!done) e.currentTarget.style.color = "#bbb";
        }}
      >
        {problem.title}
      </a>

      {/* Difficulty badge */}
      <span
        style={{
          fontSize: "0.65rem",
          padding: "0.2rem 0.5rem",
          borderRadius: 3,
          background: ds.bg,
          color: ds.text,
          border: `1px solid ${ds.border}`,
          fontWeight: 500,
          flexShrink: 0,
          letterSpacing: "0.02em",
        }}
      >
        {problem.difficulty}
      </span>
    </div>
  );
}
