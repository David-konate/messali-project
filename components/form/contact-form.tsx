'use client'

import { useState } from 'react'

type FormState = 'idle' | 'loading' | 'success' | 'error'

const subjects = [
  'Question sur une collection',
  'Commande & livraison',
  'Collaboration / presse',
  'Retour & échange',
  'Autre',
]

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle')
  const [form, setForm] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: '',
  })

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')

    try {
      /* ****
         Remplacer par votre logique d'envoi :
         - API Route Next.js : fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
         - Service tiers : Resend, EmailJS, Formspree, etc.
         **** */
      await new Promise((resolve) => setTimeout(resolve, 1200)) // simulation
      setState('success')
      setForm({ nom: '', email: '', sujet: '', message: '' })
    } catch {
      setState('error')
    }
  }

  /* ── Succès ── */
  if (state === 'success') {
    return (
      <div
        style={{
          padding: '3rem 2rem',
          border: '1px solid var(--gris-clair)',
          textAlign: 'center',
          background: 'var(--ecru)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1.5rem',
            color: 'var(--or)',
            marginBottom: '1rem',
          }}
        >
          ✓
        </p>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: '1.5rem',
            marginBottom: '0.75rem',
          }}
        >
          Message envoyé.
        </h3>
        <span className="divider divider-center" />
        <p style={{ fontSize: '0.85rem', color: 'var(--gris)' }}>
          Merci pour votre message. Nous vous répondrons sous 48h.
        </p>
        <button
          onClick={() => setState('idle')}
          style={{
            marginTop: '2rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--gris)',
            background: 'none',
            border: '1px solid var(--gris-clair)',
            padding: '0.75rem 1.5rem',
            cursor: 'pointer',
          }}
        >
          Nouveau message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
    >
      {/* Nom & Email */}
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
        className="form-row"
      >
        <Field label="Nom" required>
          <input
            type="text"
            name="nom"
            id="nom"
            value={form.nom}
            onChange={handleChange}
            placeholder="Votre nom"
            required
            autoComplete="name"
          />
        </Field>
        <Field label="Email" required>
          <input
            type="email"
            name="email"
            id="email"
            value={form.email}
            onChange={handleChange}
            placeholder="votre@email.com"
            required
            autoComplete="email"
          />
        </Field>
      </div>

      {/* Sujet */}
      <Field label="Sujet" required>
        <select
          name="sujet"
          id="sujet"
          value={form.sujet}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Choisir un sujet
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      {/* Message */}
      <Field label="Message" required>
        <textarea
          name="message"
          id="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Votre message..."
          required
          rows={6}
          style={{ resize: 'vertical', minHeight: '140px' }}
        />
      </Field>

      {/* Erreur */}
      {state === 'error' && (
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            color: '#dc2626',
            padding: '0.75rem 1rem',
            border: '1px solid #fca5a5',
            background: '#fef2f2',
          }}
        >
          Une erreur est survenue. Veuillez réessayer ou nous contacter par
          email directement.
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={state === 'loading'}
        className="btn btn-primary"
        style={{
          alignSelf: 'flex-start',
          opacity: state === 'loading' ? 0.6 : 1,
          cursor: state === 'loading' ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        {state === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
        {state !== 'loading' && <span style={{ fontSize: '0.8rem' }}>→</span>}
      </button>

      {/* Styles formulaire */}
      <style>{`
        input, textarea, select {
          width: 100%;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 300;
          letter-spacing: 0.04em;
          color: var(--noir);
          background: var(--blanc-casse);
          border: 1px solid var(--gris-clair);
          padding: 0.875rem 1rem;
          outline: none;
          transition: border-color 0.3s ease;
          appearance: none;
          -webkit-appearance: none;
        }
        input:focus, textarea:focus, select:focus {
          border-color: var(--noir);
        }
        input::placeholder, textarea::placeholder {
          color: var(--gris);
          opacity: 0.6;
        }
        select {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238a8680' stroke-width='1.2' fill='none'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          padding-right: 2.5rem;
          cursor: pointer;
        }
        @media (max-width: 520px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  )
}

/* ── Field wrapper ────────────────────────────────────────────────────────── */
function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <label
        htmlFor={label.toLowerCase()}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          fontWeight: 500,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--gris)',
        }}
      >
        {label}
        {required && (
          <span style={{ color: 'var(--or)', marginLeft: '0.25rem' }}>*</span>
        )}
      </label>
      {children}
    </div>
  )
}
