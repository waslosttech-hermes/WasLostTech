import { useState, type FormEvent } from 'react'

type Errors = {
  email?: string
  consent?: string
}

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<string | null>(null)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}
    const trimmed = email.trim()
    if (!trimmed) {
      next.email = 'Enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      next.email = 'Enter a valid email address.'
    }
    if (!consent) {
      next.consent = 'Confirm that WasLost may use this email for updates.'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(trimmed)
  }

  return (
    <section className="section waitlist-section" id="waitlist" aria-labelledby="waitlist-title">
      <div className="wrap waitlist-layout">
        <div>
          <h2 className="section-title" id="waitlist-title">
            Early access
          </h2>
          <p className="prose" style={{ marginTop: '1.1rem' }}>
            Join the waitlist for marketplace launch notes, the first Sanctuary, and $LOST holder
            updates. This site is a static preview: nothing is transmitted until a backend is
            wired.
          </p>
        </div>

        {submitted ? (
          <div className="draft-panel" role="status">
            <h3>Waitlist preview</h3>
            <p className="prose">
              This is a local preview for {submitted}. Backend submission is not yet wired, so
              nothing was sent and no email was stored.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSubmitted(null)
                setEmail('')
                setConsent(false)
              }}
            >
              Edit email
            </button>
          </div>
        ) : (
          <form className="owner-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="waitlist-email">Email</label>
              <input
                id="waitlist-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'waitlist-email-error' : 'waitlist-privacy'}
              />
              {errors.email ? (
                <p className="field-error" id="waitlist-email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <label className="consent-row" htmlFor="waitlist-consent">
              <input
                id="waitlist-consent"
                name="consent"
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'waitlist-consent-error' : 'waitlist-privacy'}
              />
              <span id="waitlist-privacy">
                We use your email only to send WasLost updates. Unsubscribe any time.
              </span>
            </label>
            {errors.consent ? (
              <p className="field-error" id="waitlist-consent-error">
                {errors.consent}
              </p>
            ) : null}

            <button type="submit" className="btn btn-primary">
              Join the waitlist
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
