import { useState } from "react";

const COLUMNS = [
  { key: "todo", label: "To Do", cls: "dark" },
  { key: "progress", label: "In Progress", cls: "blue" },
  { key: "completed", label: "Completed", cls: "green" },
  { key: "overdue", label: "Overdue", cls: "red" },
];

const dateOnly = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

function Card({ todo, col, onToggle, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const act = (fn) => () => { setOpen(false); fn(todo); };

  return (
    <article className={todo.isCompleted ? "task-card done" : "task-card"}>
      <div className="task-card-source">
        <span className="drag-dots">⠿</span>
        <span className="source-name">{todo.description?.trim() || "Workspace"}</span>
        <div className="menu-wrap">
          <button className="dots" onClick={() => setOpen(!open)} aria-label="Tùy chọn">•••</button>
          {open && <><div className="backdrop" onClick={() => setOpen(false)} /><div className="menu"><button onClick={act(onToggle)}>{todo.isCompleted ? "Move to In Progress" : "Mark as Completed"}</button><button onClick={act(onEdit)}>Edit task</button><button className="danger" onClick={act(onDelete)}>Delete task</button></div></>}
        </div>
      </div>
      <label className="task-title">
        <input type="checkbox" checked={todo.isCompleted} onChange={() => onToggle(todo)} />
        <span>{todo.title}</span>
      </label>
      <div className="task-card-bottom">
        <span className={col === "overdue" ? "task-date late" : "task-date"}>{dateOnly(todo.deadline)}</span>
        <span className={`priority-pill ${todo.priority?.toLowerCase()}`}>{todo.priority}</span>
      </div>
    </article>
  );
}

export default function TodoBoard({ todos, onToggle, onEdit, onDelete }) {
  const groups = { todo: [], progress: [], completed: [], overdue: [] };
  const pending = todos.filter((t) => !t.isCompleted && new Date(t.deadline) >= new Date());
  const completed = todos.filter((t) => t.isCompleted);
  const overdue = todos.filter((t) => !t.isCompleted && new Date(t.deadline) < new Date());
  pending.forEach((t, i) => groups[i % 2 ? "progress" : "todo"].push(t));
  groups.completed = completed;
  groups.overdue = overdue;

  return (
    <div className="board">
      {COLUMNS.map((c) => (
        <section key={c.key} className="column">
          <div className="column-header"><span className={`column-label ${c.cls}`}>{c.label}</span><span className="column-count">{groups[c.key].length}</span><button className="column-add" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>••• <b>＋</b></button></div>
          <div className="column-cards">
            {groups[c.key].map((t) => <Card key={t._id} todo={t} col={c.key} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
