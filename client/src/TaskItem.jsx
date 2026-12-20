import { useState } from "react";
import TaskForm from "./TaskForm.jsx";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className="task">
        <TaskForm
          initial={{
            title: task.title,
            description: task.description || "",
            priority: task.priority,
            dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
          }}
          submitLabel="Save"
          onCancel={() => setEditing(false)}
          onSubmit={async (data) => { await onUpdate(data); setEditing(false); }}
        />
      </li>
    );
  }

  return (
    <li className={`task ${task.status}`}>
      <div>
        <strong>{task.title}</strong>
        <span className={`badge ${task.priority}`}>{task.priority}</span>
        {task.description && <p>{task.description}</p>}
        {task.dueDate && <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>}
      </div>
      <div className="actions">
        <select value={task.status} onChange={(e) => onUpdate({ status: e.target.value })}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <button className="secondary" onClick={() => setEditing(true)}>Edit</button>
        <button className="danger" onClick={() => { if (window.confirm("Delete this task?")) onDelete(); }}>Delete</button>
      </div>
    </li>
  );
}
