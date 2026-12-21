import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import People from './components/People.jsx'
import Register from './components/Register.jsx'
import Logo from './components/Logo.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Home />
        <About />
        <People />
        <Register />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <Logo className="footer-logo" />
          <p>
            Jotno is not an emergency service. In an emergency, call your local
            emergency number or go to the nearest hospital.
          </p>
          <p>© {new Date().getFullYear()} Jotno</p>
        </div>
      </footer>
    </>
  )
}
