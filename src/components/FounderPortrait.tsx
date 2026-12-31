import { useState } from 'react'
import type { FounderProfile } from '../listings'

type FounderPortraitProps = {
  founder?: FounderProfile
  live?: boolean
  sample?: boolean
}

export function FounderPortrait({ founder, live = false, sample = false }: FounderPortraitProps) {
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(founder?.portrait) && !failed

  return (
    <div className={`founder-portrait${live ? ' is-live' : ''}`}>
      {showPhoto ? (
        <img
          src={founder?.portrait}
          alt={`${founder?.name} portrait`}
          width={88}
          height={88}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="founder-fallback" aria-hidden="true">
          {founder?.initials ?? (sample ? 'NS' : 'WL')}
        </div>
      )}
      <span className="sr-only">
        {founder ? `${founder.name}, ${founder.role}` : 'Network sample, founder not listed'}
      </span>
    </div>
  )
}
