import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="detail-page wrap">
      <h1 className="section-title">Page not found</h1>
      <p className="prose">That route is not on the WasLost site.</p>
      <p>
        <Link className="btn btn-primary" to="/">
          Return home
        </Link>
      </p>
    </section>
  )
}
