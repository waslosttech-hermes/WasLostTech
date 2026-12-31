import { BadgeCheck } from 'lucide-react'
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
    <div className={`founder-portrait${live ? ' is-live' : ''}${sample ? ' is-sample' : ''}`}>
      {showPhoto ? (
        <img
          src={founder?.portrait}
          alt={`${founder?.name} portrait`}
          width={88}
          height={88}
          onError={() => setFailed(true)}
        />
      ) : sample ? (
        <svg className="property-glyph" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M8 46 L24 22 L34 36 L44 18 L56 46 Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="46" cy="16" r="3" fill="currentColor" />
        </svg>
      ) : (
        <div className="founder-fallback" aria-hidden="true">
          {founder?.initials ?? 'WL'}
        </div>
      )}
      {founder?.verified ? (
        <span className="verified-mark" aria-label="Verified founder">
          <BadgeCheck size={14} />
        </span>
      ) : null}
      <span className="sr-only">
        {founder ? `${founder.name}, ${founder.role}` : 'Network sample, founder not listed'}
      </span>
    </div>
  )
}
