export default function Filters({ value, onChange }) {
  const set = (key) => (e) => onChange({ ...value, [key]: e.target.value });
  return (
    <div className="filters">
      <select value={value.status} onChange={set("status")}>
        <option value="all">Tất cả công việc</option>
        <option value="completed">Đã hoàn thành</option>
        <option value="pending">Chưa hoàn thành</option>
        <option value="overdue">Quá hạn</option>
      </select>
      <select value={value.priority} onChange={set("priority")}>
        <option value="all">Mọi mức ưu tiên</option>
        <option value="High">Ưu tiên cao (High)</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <input className="search" placeholder="Tìm theo tên công việc" value={value.q} onChange={set("q")} />
    </div>
  );
}
