import { TOPICS } from "./topics";

function TopicChart({ sessions }) {
  const totals = TOPICS.map((t) => ({
    topic: t,
    minutes: sessions
      .filter((s) => s.topic === t)
      .reduce((sum, s) => sum + s.minutes, 0),
  }));
  const max = Math.max(...totals.map((t) => t.minutes), 1);

  return (
    <div>
      <h2>Time spent</h2>
      {totals.map((t) => (
        <div key={t.topic} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
          <span style={{ width: 90 }}>{t.topic}</span>
          <div style={{ flex: 1, background: "#eee" }}>
            <div style={{ width: `${(t.minutes / max) * 100}%`, height: 18, background: "#4f46e5" }} />
          </div>
          <span style={{ width: 70 }}>{t.minutes} min</span>
        </div>
      ))}
    </div>
  );
}

export default TopicChart;