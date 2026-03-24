export default function ProgressBar({ solved, total }) {
  const progress = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "0.5rem",
        }}
      >
        <span style={{ fontSize: "0.78rem", color: "#555" }}>
          {solved}/{total} solved
        </span>
        <span
          style={{
            fontSize: "0.78rem",
            fontWeight: 600,
            color: progress === 100 ? "#4ade80" : "#22d3ee",
          }}
        >
          {progress}%
        </span>
      </div>

      <div
        style={{
          height: 4,
          background: "#1e1e22",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background:
              progress === 100
                ? "#4ade80"
                : "linear-gradient(90deg, #4ade80, #22d3ee)",
            borderRadius: 2,
            transition: "width 0.4s ease",
          }}
        />
      </div>

      {progress === 100 && (
        <p
          style={{
            marginTop: "0.4rem",
            fontSize: "0.7rem",
            color: "#4ade80",
            textAlign: "right",
          }}
        >
          ✓ all done!
        </p>
      )}
    </div>
  );
}
