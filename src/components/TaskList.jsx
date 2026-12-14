export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return <p className="empty">Abhi koi task nahi.</p>

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={task.done ? 'done' : ''}>
          <label>
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task)} />
            <span>{task.title}</span>
          </label>
          <button className="delete" onClick={() => onDelete(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
