import { useState } from "react";

const COLUMNS = [
  { key: "todo", label: "Chưa hoàn thành", cls: "dark" },
  { key: "completed", label: "Hoàn thành", cls: "green" },
  { key: "overdue", label: "Quá hạn", cls: "red" },
];

const bucket = (t) => (t.isCompleted ? "completed" : new Date(t.deadline) < new Date() ? "overdue" : "todo");
const dateTime = (iso) =>
  new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
const dateOnly = (iso) => new Date(iso).toLocaleDateString("vi-VN");
const STATUS_TEXT = { todo: "Chưa hoàn thành", completed: "Đã hoàn thành", overdue: "Quá hạn" };

function Card({ todo, col, onToggle, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const act = (fn) => () => {
    setOpen(false);
    fn(todo);
  };

  return (
    <div className={todo.isCompleted ? "task done" : "task"}>
      <div className="task-top">
        <span className={`status-text ${col}`}>{STATUS_TEXT[col]}</span>
        <div className="menu-wrap">
          <button className="dots" onClick={() => setOpen(!open)} aria-label="Tùy chọn">
            ⋯
          </button>
          {open && (
            <>
              <div className="backdrop" onClick={() => setOpen(false)} />
              <div className="menu">
                <button onClick={act(onToggle)}>{todo.isCompleted ? "Chuyển về chưa hoàn thành" : "Đánh dấu hoàn thành"}</button>
                <button onClick={act(onEdit)}>Sửa</button>
                <button className="danger" onClick={act(onDelete)}>Xóa</button>
              </div>
            </>
          )}
        </div>
      </div>

      <label className="task-title">
        <input type="checkbox" checked={todo.isCompleted} onChange={() => onToggle(todo)} title="Đánh dấu hoàn thành" />
        <span>{todo.title}</span>
      </label>
      {todo.description && <div className="task-desc">{todo.description}</div>}

      <div className="task-bottom">
        <div className="task-dates">
          <div className={col === "overdue" ? "late" : ""}>Hạn: {dateTime(todo.deadline)}</div>
          <div>Tạo: {dateOnly(todo.createdAt)}</div>
        </div>
        <span className={`pill ${todo.priority.toLowerCase()}`}>{todo.priority}</span>
      </div>
    </div>
  );
}

export default function TodoBoard({ todos, onToggle, onEdit, onDelete }) {
  const groups = { todo: [], completed: [], overdue: [] };
  todos.forEach((t) => groups[bucket(t)].push(t));

  return (
    <div className="board">
      {COLUMNS.map((c) => (
        <section key={c.key} className="column">
          <div className="col-head">
            <span className={`col-label ${c.cls}`}>{c.label}</span>
            <span className="col-count">{groups[c.key].length}</span>
          </div>
          {groups[c.key].length === 0 && <p className="muted small">Không có công việc</p>}
          {groups[c.key].map((t) => (
            <Card key={t._id} todo={t} col={c.key} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </section>
      ))}
    </div>
  );
}
