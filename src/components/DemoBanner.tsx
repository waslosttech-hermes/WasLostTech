type DemoBannerProps = {
  children?: string
}

export function DemoBanner({
  children = 'Demo preview. Feed, forum, streams, chat, clips, and the reward ledger are fictional local state. No backend is wired.',
}: DemoBannerProps) {
  return (
    <p className="demo-banner" role="status">
      <span className="demo-banner-kicker">Demo preview</span>
      {children}
    </p>
  )
}
