export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#overview" aria-label="Daymark home">
        <span className="brand-mark" aria-hidden="true">d</span>
        <span>daymark</span>
      </a>
      <nav className="header-nav" aria-label="Main navigation">
        <a className="header-link header-link-active" href="#overview">Overview</a>
        <a className="header-link" href="#tasks">My tasks</a>
      </nav>
      <div className="header-profile" aria-label="Your workspace">
        <span className="profile-dot" aria-hidden="true">R</span>
        <span className="profile-name">My workspace</span>
      </div>
    </header>
  )
}
