const BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(BASE + path, { headers: { "Content-Type": "application/json" }, ...options });
  } catch {
    throw new Error("Không kết nối được máy chủ. Nếu dùng Render gói Free, hãy đợi khoảng 1 phút rồi thử lại.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Có lỗi xảy ra");
  return data;
}

export const api = {
  list: ({ filter = "all", priority = "all", q = "" }) => {
    const params = new URLSearchParams({ filter });
    if (priority !== "all") params.set("priority", priority);
    if (q.trim()) params.set("q", q.trim());
    return request(`/api/todos?${params}`);
  },
  stats: () => request("/api/todos/stats"),
  create: (body) => request("/api/todos", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) => request(`/api/todos/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  toggle: (id) => request(`/api/todos/${id}/toggle`, { method: "PATCH" }),
  remove: (id) => request(`/api/todos/${id}`, { method: "DELETE" }),
};
