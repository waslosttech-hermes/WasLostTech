import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Gap } from '../components/Gap'
import { Hero } from '../components/Hero'
import { HowItWorks } from '../components/HowItWorks'
import { Owners } from '../components/Owners'
import { Properties } from '../components/Properties'
import { SeedPlan } from '../components/SeedPlan'
import { Tokenomics } from '../components/Tokenomics'
import { Waitlist } from '../components/Waitlist'
import { WhitePaper } from '../components/WhitePaper'

type HomePageProps = {
  onOpenReader: () => void
}

export function HomePage({ onOpenReader }: HomePageProps) {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [location.hash])

  return (
    <>
      <Hero />
      <Gap />
      <Properties />
      <HowItWorks />
      <Tokenomics />
      <SeedPlan />
      <Owners />
      <Waitlist />
      <WhitePaper onOpenReader={onOpenReader} />
    </>
  )
}
