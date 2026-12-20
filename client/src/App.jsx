import { useEffect, useState, useCallback } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";
import TaskForm from "./TaskForm.jsx";
import TaskItem from "./TaskItem.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: "", priority: "", search: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setTasks(await getTasks(filters));
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  const run = async (action) => {
    try { await action(); setError(""); await load(); }
    catch (e) { setError(e.message); throw e; }
  };

  const counts = {
    todo: tasks.filter((t) => t.status === "todo").length,
    "in-progress": tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <main className="container">
      <h1>TaskFlow</h1>
      <p className="subtitle">A simple task manager built with the MERN stack</p>

      {error && <div className="error" role="alert">{error}</div>}

      <TaskForm onSubmit={(task) => run(() => createTask(task))} />

      <section className="filters">
        <input
          placeholder="Search by title..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <select value={filters.priority} onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </section>

      <p className="counts">
        To do: {counts.todo} · In progress: {counts["in-progress"]} · Done: {counts.done}
      </p>

      {loading ? <p>Loading...</p> : tasks.length === 0 ? (
        <p className="empty">No tasks found. Add your first task above.</p>
      ) : (
        <ul className="tasks">
          {tasks.map((t) => (
            <TaskItem
              key={t._id}
              task={t}
              onUpdate={(data) => run(() => updateTask(t._id, data))}
              onDelete={() => run(() => deleteTask(t._id))}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
