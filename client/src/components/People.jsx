import { people } from '../data/people.js'

export default function People() {
  return (
    <section id="people" className="section section-tint">
      <div className="wrap">
        <h2>The people behind Jotno</h2>
        <ul className="people">
          {people.map((p) => (
            <li key={p.name}>
              {p.photo ? (
                <img className="photo" src={p.photo} alt={p.name} loading="lazy" />
              ) : (
                <div className="photo photo-empty">
                  <svg viewBox="0 0 200 240" aria-hidden="true">
                    <circle cx="100" cy="98" r="40" />
                    <path d="M20 240c0-52 34-84 80-84s80 32 80 84z" />
                  </svg>
                  <span>Add photo</span>
                </div>
              )}
              <div>
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                <p>{p.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
