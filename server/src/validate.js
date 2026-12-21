const RELATIONS = ['self', 'parent', 'relative', 'other']
const CONTACT = ['phone', 'whatsapp', 'email']

const text = (value) => (typeof value === 'string' ? value.trim() : '')

// Turns a request body into clean strings, plus an error message per bad field.
export function validateRegistration(body = {}) {
  const data = {
    name: text(body.name),
    email: text(body.email).toLowerCase(),
    phone: text(body.phone),
    location: text(body.location),
    careFor: text(body.careFor),
    contactBy: text(body.contactBy),
    message: text(body.message),
    consent: body.consent === true,
  }
  const errors = {}

  if (!data.name) errors.name = 'Enter your full name.'
  else if (data.name.length > 100) errors.name = 'Use 100 characters or fewer.'

  if (data.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter an email address like name@example.com.'

  const digits = data.phone.replace(/\D/g, '').length
  if (!/^\+?[\d\s().-]+$/.test(data.phone) || digits < 7 || digits > 15)
    errors.phone = 'Enter a phone number with its country code, like +91 98765 43210.'

  if (!data.location) errors.location = 'Enter the city and country where care is needed.'
  else if (data.location.length > 120) errors.location = 'Use 120 characters or fewer.'

  if (!RELATIONS.includes(data.careFor)) errors.careFor = 'Choose who needs care.'
  if (!CONTACT.includes(data.contactBy)) errors.contactBy = 'Choose how we should contact you.'
  if (data.message.length > 1000) errors.message = 'Use 1,000 characters or fewer.'
  if (!data.consent) errors.consent = 'Tick the box so we can contact you.'

  return { data, errors, ok: Object.keys(errors).length === 0 }
}
