export default function Footer({ remainingCount, completedCount, onClearCompleted }) {
  return (
    <footer className="task-footer">
      <span>
        <strong>{remainingCount}</strong> {remainingCount === 1 ? 'task' : 'tasks'} left
      </span>
      <span className="footer-completed">{completedCount} completed</span>
      {completedCount > 0 && (
        <button className="clear-completed" type="button" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}