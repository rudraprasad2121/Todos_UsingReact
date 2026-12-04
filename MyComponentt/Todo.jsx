export default function Todo({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item${todo.completed ? ' todo-item-completed' : ''}`}>
      <button
        className="todo-check"
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? `Mark ${todo.text} as active` : `Complete ${todo.text}`}
        aria-pressed={todo.completed}
      >
        {todo.completed && <span aria-hidden="true">✓</span>}
      </button>
      <span className="todo-text">{todo.text}</span>
      <span className={`todo-category todo-category-${todo.category.toLowerCase()}`}>
        {todo.category}
      </span>
      <button
        className="todo-delete"
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.text}`}
      >
        <span aria-hidden="true">×</span>
      </button>
    </li>
  )
}