import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AnimatePresence, motion } from 'motion/react'
import { HiArrowUpRight, HiCheck, HiOutlineClipboard, HiOutlineExclamationCircle } from 'react-icons/hi2'
import { useLanguage } from '../context/LanguageContext.js'
import { getChannels } from '../data/channels.js'
import profile from '../data/profile.js'
import './Contact.css'

// Chaves do EmailJS lidas do arquivo .env (nunca ficam escritas no código)
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const initialForm = { name: '', email: '', message: '' }

// Validação: devolve a CHAVE de cada erro (ex.: 'emailInvalid').
// O texto vem da tradução na hora de mostrar, então muda junto com o idioma.
function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'nameRequired'
  if (!form.email.trim()) errors.email = 'emailRequired'
  else if (!EMAIL_REGEX.test(form.email.trim())) errors.email = 'emailInvalid'
  if (form.message.trim().length < 10) errors.message = 'messageShort'
  return errors
}

// Página "Contato": canais diretos + formulário que envia e-mail pelo EmailJS
export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [copied, setCopied] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    const next = { ...form, [name]: value }
    setForm(next)
    // depois que o campo foi visitado, revalida enquanto a pessoa digita
    if (touched[name]) setErrors(validate(next))
  }

  function handleBlur(e) {
    const { name, value } = e.target
    // só marca como visitado se a pessoa escreveu algo (evita erro ao só passar pelo campo)
    if (!value.trim() && !touched[name]) return
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(form))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    setTouched({ name: true, email: true, message: true })
    const firstError = Object.keys(found)[0]
    if (firstError) {
      document.getElementById(firstError)?.focus()
      return
    }

    setStatus('sending')
    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error('Chaves do EmailJS não configuradas no .env')
      }
      // from_name, from_email e message precisam ter os mesmos nomes do template no EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, reply_to: form.email, message: form.message },
        { publicKey: PUBLIC_KEY },
      )
      setStatus('success')
      setForm(initialForm)
      setTouched({})
      setErrors({})
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const fields = [
    { name: 'name', label: c.name, placeholder: c.namePh, type: 'text', autoComplete: 'name' },
    { name: 'email', label: c.email, placeholder: c.emailPh, type: 'email', autoComplete: 'email' },
    { name: 'message', label: c.message, placeholder: c.messagePh, textarea: true },
  ]

  return (
    <div className="container contact">
      <div className="contact-info">
        <header className="page-head">
          <h1>{c.title}</h1>
          <p>{c.subtitle}</p>
        </header>

        <h2 className="channels-title">{c.channels}</h2>
        <ul className="channels">
          {getChannels().map(({ key, label, href, icon: Icon, handle }) => (
            <li key={key}>
              <a
                href={href}
                className="channel"
                target={key === 'email' ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                <Icon className="channel-icon" aria-hidden="true" />
                <span className="channel-text">
                  <span className="channel-label">{label}</span>
                  <span className="channel-handle">{handle}</span>
                </span>
                <HiArrowUpRight className="channel-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <button className="copy-btn" onClick={copyEmail}>
          {copied ? <HiCheck aria-hidden="true" /> : <HiOutlineClipboard aria-hidden="true" />}
          <span aria-live="polite">{copied ? c.copied : c.copy}</span>
        </button>
      </div>

      <div className="card contact-card">
        <AnimatePresence mode="wait" initial={false}>
          {status === 'success' ? (
            <motion.div
              key="success"
              className="success"
              role="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="success-icon" aria-hidden="true">
                <HiCheck />
              </span>
              <h2>{c.successTitle}</h2>
              <p>{c.successText}</p>
              <button className="btn btn-secondary" onClick={() => setStatus('idle')}>
                {c.again}
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="form"
              onSubmit={handleSubmit}
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {fields.map((f) => {
                const Input = f.textarea ? 'textarea' : 'input'
                const errorKey = touched[f.name] && errors[f.name]
                return (
                  <div key={f.name} className={`field ${errorKey ? 'has-error' : ''}`}>
                    <label htmlFor={f.name}>{f.label}</label>
                    <Input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      rows={f.textarea ? 6 : undefined}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      value={form[f.name]}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errorKey}
                      aria-describedby={errorKey ? `${f.name}-error` : undefined}
                    />
                    {errorKey && (
                      <span id={`${f.name}-error`} className="field-error">
                        {c.errors[errorKey]}
                      </span>
                    )}
                  </div>
                )
              })}

              {status === 'error' && (
                <p className="form-error" role="alert">
                  <HiOutlineExclamationCircle aria-hidden="true" />
                  {c.error}
                </p>
              )}

              <button type="submit" className="btn btn-primary submit" disabled={status === 'sending'}>
                {status === 'sending' ? c.sending : c.send}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
