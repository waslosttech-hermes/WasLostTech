import type { Listing } from '../listings'

export function ImageCreditLine({ listing }: { listing: Listing }) {
  const credit = listing.imageCredit
  if (!credit) return null

  return (
    <p className="image-credit">
      {credit.caption} Photo:{' '}
      <a href={credit.sourceHref} target="_blank" rel="noreferrer">
        {credit.attribution}
      </a>
      {', '}
      <a href={credit.licenseHref} target="_blank" rel="noreferrer">
        {credit.license}
      </a>
      . Resized and converted to WebP.
    </p>
  )
}

export function ReservedCentresStrip({ listing }: { listing: Listing }) {
  if (!listing.reservedCentres?.length) return null

  return (
    <section className="reserved-strip" aria-label="Reserved centres">
      <h3>Reserved centres</h3>
      <p className="muted">
        Madeira is the first of five reserved 5D Earth centres. The other four are reserved and not
        purchased.
      </p>
      <ul>
        {listing.reservedCentres.map((centre) => (
          <li key={centre.name}>
            <strong>{centre.name}</strong>
            <span className="role-badge">{centre.status}</span>
            {centre.note ? <span className="muted">{centre.note}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function CommunityChannelNote({ listing }: { listing: Listing }) {
  if (!listing.communityChannel) return null
  return (
    <p className="community-channel" role="status">
      {listing.communityChannel}
    </p>
  )
}
