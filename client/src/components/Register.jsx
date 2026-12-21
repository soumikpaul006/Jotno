import RegisterForm from './RegisterForm.jsx'

const googleForm = import.meta.env.VITE_GOOGLE_FORM_URL?.trim()

function embedUrl(link) {
  const url = new URL(link)
  url.searchParams.set('embedded', 'true')
  return url.toString()
}

export default function Register() {
  return (
    <section id="register" className="section">
      <div className="wrap register">
        <div className="register-intro">
          <h2>Register</h2>
          <p>Leave your contact details and we will get in touch to talk about the care you need.</p>
          <p>Please do not include medical details here. We will ask about those when we speak.</p>
        </div>
        {googleForm ? (
          <div>
            <iframe className="google-form" src={embedUrl(googleForm)} title="Jotno registration form" />
            <p><a href={googleForm} target="_blank" rel="noreferrer">Open the form in a new tab</a></p>
          </div>
        ) : (
          <RegisterForm />
        )}
      </div>
    </section>
  )
}
