import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="header-logo" href="#home" aria-label="Jotno, back to top">
          <Logo />
        </a>
        <nav aria-label="Main">
          <a className="nav-home" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#people">People</a>
          <a href="#register">Register</a>
        </nav>
      </div>
    </header>
  )
}
