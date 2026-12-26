export default function Stats({ stats }) {
  const items = [
    ["Tổng số công việc", stats.total, "total", "▤"],
    ["Đã hoàn thành", stats.completed, "green", "✓"],
    ["Chưa hoàn thành", stats.pending, "blue", "◷"],
    ["Quá hạn", stats.overdue, "red", "!"],
  ];
  return (
    <div className="stats">
      {items.map(([label, value, color, icon]) => (
        <div key={label} className={`stat-card ${color}`}>
          <span className="stat-icon">{icon}</span>
          <span className="stat-copy">
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
          </span>
        </div>
      ))}
    </div>
  );
}
