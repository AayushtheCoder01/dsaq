import { FILTER_OPTIONS } from "../data/topics";

const FILTER_COLORS = {
  All: "#22d3ee",
  Easy: "#4ade80",
  Medium: "#facc15",
  Hard: "#f87171",
};

export default function FilterBar({ filter, setFilter }) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      {FILTER_OPTIONS.map((option) => {
        const isActive = filter === option;
        const accentColor = FILTER_COLORS[option];

        return (
          <button
            key={option}
            onClick={() => setFilter(option)}
            style={{
              padding: "0.3rem 0.75rem",
              borderRadius: 4,
              border: `1px solid ${isActive ? "transparent" : "#222"}`,
              fontSize: "0.72rem",
              fontFamily: "inherit",
              cursor: "pointer",
              transition: "all 0.15s",
              background: isActive ? accentColor : "#111114",
              color: isActive ? "#000" : "#555",
              fontWeight: isActive ? 600 : 400,
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = "#aaa";
                e.currentTarget.style.borderColor = "#333";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = "#555";
                e.currentTarget.style.borderColor = "#222";
              }
            }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
