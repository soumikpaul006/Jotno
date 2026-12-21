import { useEffect, useRef, useState } from 'react'

const EMPTY = {
  name: '', email: '', phone: '', location: '',
  careFor: '', contactBy: '', message: '', consent: false, website: '',
}
const CARE_FOR = [
  ['parent', 'My parent'], ['relative', 'Another relative'],
  ['self', 'Myself'], ['other', 'Someone else'],
]
const CONTACT_BY = [['phone', 'Phone call'], ['whatsapp', 'WhatsApp'], ['email', 'Email']]

export default function RegisterForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [problem, setProblem] = useState('')
  const formRef = useRef(null)
  const doneRef = useRef(null)

  // Move to the first field that needs fixing, or to the confirmation.
  useEffect(() => {
    if (Object.keys(errors).length) formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
  }, [errors])
  useEffect(() => {
    if (status === 'done') doneRef.current?.focus()
  }, [status])

  const change = (e) => {
    const { name, type, checked, value } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    setProblem('')
    setErrors({})
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const body = await res.json().catch(() => ({}))
      if (res.ok) {
        setValues(EMPTY)
        setStatus('done')
        return
      }
      setErrors(body.errors || {})
      setProblem(body.error || 'Your registration was not saved. Try again in a few minutes.')
    } catch {
      setProblem('We could not reach the server. Check your internet connection and try again.')
    }
    setStatus('idle')
  }

  if (status === 'done') {
    return (
      <div className="form done" ref={doneRef} tabIndex={-1} role="status">
        <h3>You are registered</h3>
        <p>Thank you. We have your details and will contact you.</p>
        <button className="button" type="button" onClick={() => setStatus('idle')}>
          Register another person
        </button>
      </div>
    )
  }

  // Shared attributes that connect a field to its error message.
  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: change,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })
  const error = (name) =>
    errors[name] && <p className="error" id={`${name}-error`}>{errors[name]}</p>

  const choices = (name, legend, options) => (
    <fieldset aria-describedby={errors[name] ? `${name}-error` : undefined}>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map(([value, label]) => (
          <label key={value}>
            <input
              type="radio" name={name} value={value}
              checked={values[name] === value} onChange={change}
              aria-invalid={errors[name] ? true : undefined}
            />
            {label}
          </label>
        ))}
      </div>
      {error(name)}
    </fieldset>
  )

  return (
    <form className="form" ref={formRef} onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input {...field('name')} autoComplete="name" maxLength={100} />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone number, with country code</label>
        <input {...field('phone')} type="tel" autoComplete="tel" maxLength={40} />
        {error('phone')}
      </div>
      <div className="field">
        <label htmlFor="email">Email address</label>
        <input {...field('email')} type="email" autoComplete="email" maxLength={200} />
        {error('email')}
      </div>
      <div className="field">
        <label htmlFor="location">City and country where care is needed</label>
        <input {...field('location')} maxLength={120} />
        {error('location')}
      </div>
      {choices('careFor', 'Who needs care?', CARE_FOR)}
      {choices('contactBy', 'How should we contact you?', CONTACT_BY)}
      <div className="field">
        <label htmlFor="message">Best time to reach you, or anything else (optional)</label>
        <textarea {...field('message')} rows={3} maxLength={1000} />
        {error('message')}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input {...field('website')} tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field">
        <label className="consent">
          <input
            type="checkbox" name="consent" checked={values.consent} onChange={change}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          Jotno may save these details and use them to contact me about care.
        </label>
        {error('consent')}
      </div>
      {problem && <p className="problem" role="alert">{problem}</p>}
      <button className="button" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Registering…' : 'Register'}
      </button>
    </form>
  )
}
