// Backend ka URL .env file se aata hai (VITE_API_URL).
// Khali ho to app "demo mode" mein chalti hai aur data browser mein save hota hai.
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const isDemo = !API_URL

async function request(path, options) {
  const res = await fetch(API_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`Server error (${res.status})`)
  return res.status === 204 ? null : res.json()
}

const load = () => JSON.parse(localStorage.getItem('tasks') || '[]')
const save = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks))

const demo = {
  getTasks: async () => load(),
  addTask: async (title) => {
    const task = { id: Date.now(), title, done: false }
    save([task, ...load()])
    return task
  },
  updateTask: async (id, done) => {
    save(load().map((t) => (t.id === id ? { ...t, done } : t)))
    return { ...load().find((t) => t.id === id) }
  },
  deleteTask: async (id) => save(load().filter((t) => t.id !== id)),
}

const server = {
  getTasks: () => request('/api/tasks'),
  addTask: (title) => request('/api/tasks', { method: 'POST', body: JSON.stringify({ title }) }),
  updateTask: (id, done) => request(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ done }) }),
  deleteTask: (id) => request(`/api/tasks/${id}`, { method: 'DELETE' }),
}

export const api = isDemo ? demo : server
