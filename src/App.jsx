import { useEffect, useState } from 'react'
import { api, isDemo } from './api.js'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function run(action) {
    try {
      setError('')
      await action()
      return true
    } catch (e) {
      setError(`Backend se connect nahi ho saka: ${e.message}`)
      return false
    }
  }

  useEffect(() => {
    run(async () => setTasks(await api.getTasks())).finally(() => setLoading(false))
  }, [])

  const addTask = (title) =>
    run(async () => {
      const task = await api.addTask(title)
      setTasks((list) => [task, ...list])
    })

  const toggleTask = (task) =>
    run(async () => {
      const updated = await api.updateTask(task.id, !task.done)
      setTasks((list) => list.map((t) => (t.id === task.id ? updated : t)))
    })

  const deleteTask = (id) =>
    run(async () => {
      await api.deleteTask(id)
      setTasks((list) => list.filter((t) => t.id !== id))
    })

  const pending = tasks.filter((t) => !t.done).length

  return (
    <main className="card">
      <header>
        <h1>Task Manager</h1>
        <span className="badge">{isDemo ? 'Demo mode' : 'API mode'}</span>
      </header>
      <p className="subtitle">React frontend, Azure par deployed</p>

      <TaskForm onAdd={addTask} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p className="empty">Loading...</p>
      ) : (
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      )}
      <footer>{pending} pending / {tasks.length} total</footer>
    </main>
  )
}
