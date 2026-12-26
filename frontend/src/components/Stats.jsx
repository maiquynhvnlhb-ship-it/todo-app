export default function Stats({ stats }) {
  const items = [
    ["Tổng số công việc", stats.total, ""],
    ["Hoàn thành", stats.completed, "green"],
    ["Chưa hoàn thành", stats.pending, "blue"],
    ["Quá hạn", stats.overdue, "red"],
  ];
  return (
    <div className="stats">
      <div className="side-title">Thống kê</div>
      {items.map(([label, value, color]) => (
        <div key={label} className="stat">
          <span>{label}</span>
          <strong className={color}>{value}</strong>
        </div>
      ))}
    </div>
  );
}
