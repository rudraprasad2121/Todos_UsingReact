
import './App.css'
import Header from './MyComponentt/Header.jsx'
import Todos from './MyComponentt/Todos.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Todos />
      <footer className="site-footer">
        <span>© 2026 daymark</span>
        <span>Made for a more mindful day <span aria-hidden="true">✳</span></span>
      </footer>
    </div>
  )
}
