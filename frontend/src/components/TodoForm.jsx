import { useState } from "react";

// ISO -> giá trị cho <input type="datetime-local"> theo giờ máy người dùng
const toLocalInput = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function TodoForm({ initial, submitLabel, onSubmit, onCancel, resetOnSuccess }) {
  const empty = { title: "", description: "", deadline: "", priority: "Medium" };
  const [form, setForm] = useState(
    initial
      ? { title: initial.title, description: initial.description, deadline: toLocalInput(initial.deadline), priority: initial.priority }
      : empty
  );
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setMsg("Vui lòng nhập tên công việc");
    if (!form.deadline) return setMsg("Vui lòng chọn hạn hoàn thành");
    setMsg("");
    setSaving(true);
    const ok = await onSubmit({ ...form, deadline: new Date(form.deadline).toISOString() });
    setSaving(false);
    if (ok && resetOnSuccess) setForm(empty);
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Tên công việc *
        <input value={form.title} onChange={set("title")} maxLength={150} placeholder="Ví dụ: Viết báo cáo tuần" />
      </label>
      <label>
        Mô tả
        <textarea value={form.description} onChange={set("description")} rows={3} maxLength={1000} />
      </label>
      <div className="row">
        <label>
          Hạn hoàn thành *
          <input type="datetime-local" value={form.deadline} onChange={set("deadline")} />
        </label>
        <label>
          Mức độ ưu tiên
          <select value={form.priority} onChange={set("priority")}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>
      {msg && <div className="error">{msg}</div>}
      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Đang lưu..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}
