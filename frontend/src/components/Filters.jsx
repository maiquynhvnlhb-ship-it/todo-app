export default function Filters({ value, onChange }) {
  const set = (key) => (e) => onChange({ ...value, [key]: e.target.value });
  return (
    <div className="toolbar">
      <div className="view-actions"><button className="view-button active">▦</button><button className="view-button">≡</button></div>
      <div className="filter-actions">
        <select value={value.status} onChange={set("status")}><option value="all">All Project⌄</option><option value="completed">Completed</option><option value="pending">Pending</option><option value="overdue">Overdue</option></select>
        <select value="all"><option value="all">▣ &nbsp; All Time⌄</option></select>
        <select value={value.status === "all" ? "all" : value.status} onChange={set("status")}><option value="all">All Status⌄</option><option value="completed">Completed</option><option value="pending">Pending</option><option value="overdue">Overdue</option></select>
        <select value={value.priority} onChange={set("priority")}><option value="all">All Priority⌄</option><option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option></select>
        <label className="task-search"><span>⌕</span><input placeholder="Search task / project" value={value.q} onChange={set("q")} /></label>
      </div>
    </div>
  );
}
