// Small wrapper so every component handles errors the same way.
async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data.details ? ` (${data.details.join(", ")})` : "";
    throw new Error((data.error || "Request failed") + detail);
  }
  return data;
}

export const getTasks = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return request(`/tasks${qs ? `?${qs}` : ""}`);
};
export const createTask = (task) => request("/tasks", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, task) => request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(task) });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: "DELETE" });
