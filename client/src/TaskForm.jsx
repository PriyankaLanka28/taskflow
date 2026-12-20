import { useState } from "react";

const empty = { title: "", description: "", priority: "medium", dueDate: "" };

export default function TaskForm({ onSubmit, initial = empty, submitLabel = "Add task", onCancel }) {
  const [form, setForm] = useState(initial);
  const [localError, setLocalError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setLocalError("Please enter a title");
    setLocalError("");
    try {
      await onSubmit({ ...form, dueDate: form.dueDate || null });
      if (!onCancel) setForm(empty);
    } catch { /* the parent already shows the server error */ }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input name="title" placeholder="Task title" value={form.title} onChange={change} maxLength={100} />
      <textarea name="description" placeholder="Description (optional)" value={form.description} onChange={change} maxLength={500} />
      <div className="row">
        <select name="priority" value={form.priority} onChange={change}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
        <button type="submit">{submitLabel}</button>
        {onCancel && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
      {localError && <p className="field-error">{localError}</p>}
    </form>
  );
}
