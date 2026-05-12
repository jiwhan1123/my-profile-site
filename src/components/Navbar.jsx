const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact']

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Go to home">
          AI Dev Portfolio
        </a>
        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
