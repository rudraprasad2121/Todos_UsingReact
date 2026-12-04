import { useState } from 'react'
import Todo from './Todo.jsx'
import Footer from './Footer.jsx'

const starterTodos = [
  { id: 1, text: 'Plan the week and set priorities', category: 'Plan', completed: true },
  { id: 2, text: 'Review project notes', category: 'Work', completed: false },
  { id: 3, text: 'Take a proper lunch break', category: 'Personal', completed: false },
  { id: 4, text: 'Send the design update', category: 'Work', completed: false },
]

const filters = ['All', 'Active', 'Completed']

export default function Todos() {
  const [todos, setTodos] = useState(starterTodos)
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('All')
  const completedCount = todos.filter((todo) => todo.completed).length
  const remainingCount = todos.length - completedCount
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  function addTodo(event) {
    event.preventDefault()
    const text = newTodo.trim()
    if (!text) return

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), text, category: 'Personal', completed: false },
    ])
    setNewTodo('')
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed))
  }

  return (
    <main className="page-content" id="overview">
      <section className="welcome-row" aria-labelledby="welcome-title">
        <div>
          <p className="eyebrow">A NEW DAY, YOUR WAY</p>
          <h1 id="welcome-title">Make room for what matters.</h1>
          <p className="welcome-copy">A little progress adds up. Let’s make today count.</p>
        </div>
        <div className="date-card">
          <span className="date-icon" aria-hidden="true">✳</span>
          <span><strong>Today</strong><small>One step at a time</small></span>
        </div>
      </section>

      <section className="dashboard" aria-label="Your daily tasks">
        <div className="task-panel" id="tasks">
          <div className="task-panel-heading">
            <div>
              <p className="eyebrow">YOUR LIST</p>
              <h2>Today’s tasks <span className="task-count">{todos.length}</span></h2>
            </div>
            <div className="filter-tabs" role="group" aria-label="Filter tasks">
              {filters.map((item) => (
                <button
                  className={`filter-button${filter === item ? ' filter-button-active' : ''}`}
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <form className="add-todo-form" onSubmit={addTodo}>
            <label className="visually-hidden" htmlFor="new-todo">Add a task</label>
            <span className="add-icon" aria-hidden="true">+</span>
            <input
              id="new-todo"
              type="text"
              value={newTodo}
              onChange={(event) => setNewTodo(event.target.value)}
              placeholder="Add a task to your list..."
              maxLength={120}
            />
            <button type="submit">Add task</button>
          </form>

          {visibleTodos.length > 0 ? (
            <ul className="todo-list">
              {visibleTodos.map((todo) => (
                <Todo
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">{filter === 'Completed' ? '✧' : '○'}</span>
              <p>{filter === 'Completed' ? 'No completed tasks just yet.' : 'You’re all caught up. Enjoy the breathing room!'}</p>
            </div>
          )}

          <Footer
            remainingCount={remainingCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        </div>

        <aside className="focus-panel" aria-label="Daily progress">
          <div className="focus-card-top">
            <span className="focus-sparkle" aria-hidden="true">✦</span>
            <span className="focus-label">DAILY PROGRESS</span>
          </div>
          <div
            className="progress-ring"
            style={{ '--progress': `${progress}%` }}
            role="img"
            aria-label={`${progress}% of tasks completed`}
          >
            <div className="progress-ring-inner">
              <strong>{progress}%</strong>
              <span>complete</span>
            </div>
          </div>
          <h2>{remainingCount === 0 ? 'Beautifully done.' : 'You’re on your way.'}</h2>
          <p className="focus-copy">
            {remainingCount === 0
              ? 'You made time for what matters today.'
              : `You’ve finished ${completedCount} of ${todos.length} ${todos.length === 1 ? 'task' : 'tasks'}. Keep your pace.`}
          </p>
          <div className="focus-divider" />
          <div className="focus-tip">
            <span className="tip-icon" aria-hidden="true">☼</span>
            <p><strong>A gentle reminder</strong><br />Focus on one thing at a time. You’ve got this.</p>
          </div>
          <div className="focus-decoration" aria-hidden="true">✳</div>
        </aside>
      </section>
    </main>
  )
}