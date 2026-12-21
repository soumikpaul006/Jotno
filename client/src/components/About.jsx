import { services, steps } from '../data/about.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="about-intro">
          <div className="meaning">
            <p className="meaning-word" lang="bn">যত্ন</p>
            <p>
              <strong>jotno</strong>, Bengali noun. Care: the kind you give to
              someone who matters to you.
            </p>
          </div>
          <div className="prose">
            <h2>Getting older should not mean managing alone</h2>
            <p>
              Medical care gets harder with age. There are more appointments,
              more medicines and more reports to keep track of. Often the
              children who would help live in another city, or another country.
            </p>
            <p>
              We are building Jotno to close that distance. An older person gets
              practical help with their medical care at home. Their family gets
              a clear picture of how they are doing, without having to piece it
              together over the phone.
            </p>
          </div>
        </div>

        <h3>What we help with</h3>
        <ul className="hanging">
          {services.map((s) => (
            <li key={s.title}>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>

        <h3>How to start</h3>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
