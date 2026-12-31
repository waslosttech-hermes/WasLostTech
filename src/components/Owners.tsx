import { useState, type FormEvent } from 'react'
import { formatUsd, ownerCategories } from '../data'

type Draft = {
  name: string
  category: string
  capital: string
  email: string
}

type Errors = Partial<Record<keyof Draft, string>>

const emptyDraft: Draft = {
  name: '',
  category: ownerCategories[0],
  capital: '',
  email: '',
}

function formatCapital(value: string) {
  if (!value) return 'Not specified'
  const numeric = Number(value.replace(/[$,]/g, ''))
  if (Number.isFinite(numeric)) return formatUsd(numeric)
  return value
}

function validate(draft: Draft): Errors {
  const errors: Errors = {}
  if (!draft.name.trim()) errors.name = 'Enter the sanctuary or property name.'
  if (!draft.email.trim()) {
    errors.email = 'Enter an owner email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (draft.capital.trim() && !/^\$?[\d,]+(\.\d{1,2})?$/.test(draft.capital.trim())) {
    errors.capital = 'Use a USD amount with digits only.'
  }
  return errors
}

export function Owners() {
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<Draft | null>(null)

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(draft)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted({
      ...draft,
      name: draft.name.trim(),
      email: draft.email.trim(),
      capital: draft.capital.trim(),
    })
  }

  return (
    <section className="section" id="owners" aria-labelledby="owners-title">
      <div className="wrap owners-layout">
        <div>
          <h2 className="section-title" id="owners-title">
            List Your Space
          </h2>
          <p className="prose" style={{ marginTop: '1.1rem' }}>
            If you keep an intentional place, it can become a node: its own offers, character,
            history, and participation terms, under the network’s shared goals, rules, ethics, and
            standards. 300 founders have expressed the need to raise capital and intend to do so
            through WasLost.
          </p>
          <p className="prose" style={{ marginTop: '1rem' }}>
            Ownership here means more than returns. It means belonging, contribution, and a stake in
            a better way of living. The work is regenerative across economic, social, environmental,
            health, and community life together. The legal structure for holding a node is being
            designed with counsel.
          </p>
        </div>

        {submitted ? (
          <div className="draft-panel" role="status">
            <h3>Inquiry draft</h3>
            <p className="prose">
              This is a local preview of your inquiry. Backend submission is not yet wired, so
              nothing was sent.
            </p>
            <dl className="draft-list">
              <div>
                <dt>Property or sanctuary</dt>
                <dd>{submitted.name}</dd>
              </div>
              <div>
                <dt>Retreat category</dt>
                <dd>{submitted.category}</dd>
              </div>
              <div>
                <dt>Target capital</dt>
                <dd>{formatCapital(submitted.capital)}</dd>
              </div>
              <div>
                <dt>Owner email</dt>
                <dd>{submitted.email}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSubmitted(null)}
            >
              Edit inquiry
            </button>
          </div>
        ) : (
          <form className="owner-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="owner-name">Property or sanctuary name</label>
              <input
                id="owner-name"
                name="name"
                value={draft.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Sanctuary or retreat name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'owner-name-error' : undefined}
              />
              {errors.name ? (
                <p className="field-error" id="owner-name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="owner-category">Retreat category</label>
                <select
                  id="owner-category"
                  name="category"
                  value={draft.category}
                  onChange={(event) => update('category', event.target.value)}
                >
                  {ownerCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="owner-capital">Target capital, USD</label>
                <input
                  id="owner-capital"
                  name="capital"
                  value={draft.capital}
                  onChange={(event) => update('capital', event.target.value)}
                  placeholder="Optional USD amount"
                  aria-invalid={Boolean(errors.capital)}
                  aria-describedby={errors.capital ? 'owner-capital-error' : undefined}
                />
                {errors.capital ? (
                  <p className="field-error" id="owner-capital-error">
                    {errors.capital}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="field">
              <label htmlFor="owner-email">Owner email</label>
              <input
                id="owner-email"
                name="email"
                type="email"
                value={draft.email}
                onChange={(event) => update('email', event.target.value)}
                placeholder="founder@sanctuary.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'owner-email-error' : undefined}
              />
              {errors.email ? (
                <p className="field-error" id="owner-email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Review inquiry draft
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
