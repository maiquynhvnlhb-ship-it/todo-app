import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import Filters from "./components/Filters";
import Stats from "./components/Stats";
import TodoForm from "./components/TodoForm";
import TodoBoard from "./components/TodoBoard";

const nav = [
  ["▦", "Dashboard"], ["⌕", "My Tasks"], ["◷", "Activity"], ["▧", "Projects"],
  ["▣", "Tasks"], ["▣", "Calendar"], ["⌁", "Analytics"], ["♙", "Team"],
  ["▱", "Files"], ["⌘", "Integrations"], ["⚙", "Settings"],
];

export default function App() {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, overdue: 0 });
  const [filters, setFilters] = useState({ status: "all", priority: "all", q: "" });
  const [debouncedQ, setDebouncedQ] = useState("");
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(filters.q), 300);
    return () => clearTimeout(t);
  }, [filters.q]);

  const load = useCallback(async () => {
    try {
      const [list, st] = await Promise.all([
        api.list({ filter: filters.status, priority: filters.priority, q: debouncedQ }), api.stats(),
      ]);
      setTodos(list.data); setStats(st.data); setError("");
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [filters.status, filters.priority, debouncedQ]);

  useEffect(() => { load(); }, [load]);

  const run = async (action) => {
    try { await action(); await load(); return true; }
    catch (e) { setError(e.message); return false; }
  };
  const handleSubmit = async (body) => {
    const ok = await run(() => (modal.todo ? api.update(modal.todo._id, body) : api.create(body)));
    if (ok) setModal(null); return ok;
  };
  const handleToggle = (todo) => run(() => api.toggle(todo._id));
  const handleDelete = (todo) => {
    if (window.confirm(`Bạn có chắc muốn xóa công việc "${todo.title}"?`)) run(() => api.remove(todo._id));
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">A</span> Atlas</div>
        <nav className="nav">
          {nav.map(([icon, label], i) => (
            <button className={`nav-item ${label === "My Tasks" ? "active" : ""}`} key={label}>
              <span className="nav-icon">{icon}</span><span>{label}</span>
              {label === "My Tasks" && <span className="nav-count">{stats.pending + stats.completed}</span>}
              {i === 0 && <span className="nav-caret">⌃</span>}
              {i > 2 && i < 10 && <span className="nav-caret">⌄</span>}
            </button>
          ))}
        </nav>
      </aside>

      <main className="workspace">
        <header className="global-header">
          <div className="search-box"><span>⌕</span><input placeholder="Search" /><kbd>⌘ + F</kbd></div>
          <div className="header-actions"><button className="create-top">＋ &nbsp; Create New <span>⌄</span></button><button className="icon-button">♡</button><button className="icon-button notify">♧</button><div className="avatar">RA</div><div className="profile"><strong>Reyhan Adnata</strong><span>Lead Product</span></div><span className="profile-caret">⌄</span></div>
        </header>

        <section className="task-page">
          <div className="page-heading"><h1>My Tasks</h1><button className="primary-button" onClick={() => setModal({})}>＋ &nbsp; Create New Task <span>⌄</span></button></div>
          <Stats stats={stats} />
          <Filters value={filters} onChange={setFilters} />
          {error && <div className="error">{error}</div>}
          {loading ? <p className="muted loading">Đang tải dữ liệu...</p> : (
            <TodoBoard todos={todos} onToggle={handleToggle} onEdit={(todo) => setModal({ todo })} onDelete={handleDelete} />
          )}
        </section>
      </main>

      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{modal.todo ? "Cập nhật công việc" : "Thêm công việc"}</h2>
            <TodoForm initial={modal.todo} submitLabel={modal.todo ? "Lưu thay đổi" : "Thêm công việc"} onSubmit={handleSubmit} onCancel={() => setModal(null)} />
          </div>
        </div>
      )}
    </div>
  );
}
