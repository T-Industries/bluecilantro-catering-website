import { useState } from 'react'
import { ErrorBox } from '../components/ui.jsx'
import { api } from '../lib/api.js'
import { EMAIL_ERROR, PHONE_ERROR, isValidEmail, normalizePhone } from '@shared/validation.js'

export const CONTACT = {
  email: 'catering@bluecilantro.ca',
  phone: '+1 (587) 322-0786',
  phoneHref: 'tel:+15873220786',
  city: 'Grande Prairie, Alberta',
  country: 'Canada',
  hours: 'Monday – Sunday: 9:00 AM – 6:00 PM',
}

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', website: '' }

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
)
const ICONS = {
  phone: ['M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z'],
  mail: ['M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z', 'M22 6l-10 7L2 6'],
  pin: ['M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z', 'M12 13a3 3 0 100-6 3 3 0 000 6z'],
  clock: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 6v6l4 2'],
}

function InfoItem({ icon, title, children }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cilantro-50 text-cilantro-700 ring-1 ring-cilantro-100">
        <Icon d={ICONS[icon]} />
      </div>
      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <div className="mt-0.5 text-slate-600">{children}</div>
      </div>
    </div>
  )
}

function Field({ label, id, error, optional, children }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label} {optional && <span className="font-normal text-slate-400">(optional)</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [serverError, setServerError] = useState('')

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please enter your name'
    if (!isValidEmail(form.email)) e.email = EMAIL_ERROR
    if (form.phone.trim() && !normalizePhone(form.phone)) e.phone = PHONE_ERROR
    if (form.subject.trim().length < 2) e.subject = 'Please enter a subject'
    if (form.message.trim().length < 5) e.message = 'Please enter a message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev) => {
    ev.preventDefault()
    setServerError('')
    if (!validate()) return
    setStatus('sending')
    try {
      await api('/contact', { method: 'POST', body: form })
      setStatus('sent')
    } catch (e) {
      setServerError(e.message)
      setStatus('idle')
    }
  }

  const reset = () => {
    setForm(EMPTY)
    setErrors({})
    setServerError('')
    setStatus('idle')
  }

  const inputClass = (k) => `input ${errors[k] ? 'border-red-400' : ''}`
  const sending = status === 'sending'

  return (
    <div>
      {/* Page header */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cilantro-100">We’d love to hear from you</p>
          <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">Contact Us</h1>
          <p className="mx-auto mt-3 max-w-xl text-brand-100">
            Questions about a menu, a quote for a large event, or an order you’ve placed? Send us a message and our catering team will get back to you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
        {/* Contact details */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cilantro-600">Get in touch</p>
          <h2 className="mt-2 font-display text-3xl">BlueCilantro Catering</h2>
          <div className="mt-8 space-y-6">
            <InfoItem icon="mail" title="Email">
              <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand-700 hover:underline">
                {CONTACT.email}
              </a>
            </InfoItem>
            <InfoItem icon="phone" title="Phone">
              <a href={CONTACT.phoneHref} className="font-semibold text-brand-700 hover:underline">
                {CONTACT.phone}
              </a>
            </InfoItem>
            <InfoItem icon="pin" title="Location">
              {CONTACT.city}
              <br />
              <span className="text-slate-500">{CONTACT.country}</span>
            </InfoItem>
            <InfoItem icon="clock" title="Business hours">
              {CONTACT.hours}
            </InfoItem>
          </div>
          <div className="mt-8 rounded-2xl bg-cream p-5 text-sm text-slate-700 ring-1 ring-slate-200">
            Planning an event? Please allow at least 48 hours’ notice for catering orders — larger events need more.
          </div>
        </div>

        {/* Form */}
        <div className="card p-6 sm:p-8">
          {status === 'sent' ? (
            <div className="flex flex-col items-center py-10 text-center" role="status">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cilantro-50 text-cilantro-600 ring-1 ring-cilantro-100">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h2 className="mt-5 font-display text-3xl">Message sent</h2>
              <p className="mt-2 max-w-sm text-slate-600">Thank you for reaching out. Our catering team will get back to you shortly.</p>
              <button type="button" onClick={reset} className="btn-primary mt-6">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cilantro-600">Write to us</p>
              <h2 className="mt-2 font-display text-3xl">Send a message</h2>

              {serverError && (
                <div className="mt-5">
                  <ErrorBox>{serverError}</ErrorBox>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Name" id="c-name" error={errors.name}>
                  <input id="c-name" className={inputClass('name')} autoComplete="name" maxLength={120} value={form.name} onChange={set('name')} disabled={sending} />
                </Field>
                <Field label="Email" id="c-email" error={errors.email}>
                  <input id="c-email" type="email" className={inputClass('email')} autoComplete="email" maxLength={254} value={form.email} onChange={set('email')} disabled={sending} />
                </Field>
                <Field label="Phone" id="c-phone" error={errors.phone} optional>
                  <input id="c-phone" type="tel" inputMode="tel" className={inputClass('phone')} autoComplete="tel" placeholder="(780) 555-0123" maxLength={20} value={form.phone} onChange={set('phone')} disabled={sending} />
                </Field>
                <Field label="Subject" id="c-subject" error={errors.subject}>
                  <input id="c-subject" className={inputClass('subject')} placeholder="What’s this about?" maxLength={150} value={form.subject} onChange={set('subject')} disabled={sending} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Message" id="c-message" error={errors.message}>
                    <textarea id="c-message" rows={6} className={inputClass('message')} maxLength={5000} value={form.message} onChange={set('message')} disabled={sending} />
                  </Field>
                </div>
                {/* Honeypot: hidden from people, bots fill it in */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" value={form.website} onChange={set('website')} />
              </div>

              <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-slate-200">
          <iframe
            title="Map of Grande Prairie, Alberta"
            src="https://www.google.com/maps?q=Grande+Prairie,+AB,+Canada&output=embed"
            className="h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  )
}
