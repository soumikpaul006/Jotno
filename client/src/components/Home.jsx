import Logo from './Logo.jsx'

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="wrap home-inner">
        <div>
          <h1>Care for your parents, wherever you live</h1>
          <p className="lead">
            Jotno helps older people get medical care at home, and keeps their
            family informed from any distance.
          </p>
          <a className="button button-light" href="#register">Register</a>
        </div>
        <Logo className="home-logo" animate />
      </div>
    </section>
  )
}
