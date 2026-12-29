import { useCallback, useState } from 'react'
import { ConnectModal } from './components/ConnectModal'
import { Footer } from './components/Footer'
import { Gap } from './components/Gap'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Modal } from './components/Modal'
import { Owners } from './components/Owners'
import { Properties } from './components/Properties'
import { SeedPlan } from './components/SeedPlan'
import { Tokenomics } from './components/Tokenomics'
import { Waitlist } from './components/Waitlist'
import { WhitePaper, WhitePaperReader } from './components/WhitePaper'
import type { PropertyId } from './data'

export default function App() {
  const [propertyId, setPropertyId] = useState<PropertyId>('nicoya')
  const [connectOpen, setConnectOpen] = useState(false)
  const [paperOpen, setPaperOpen] = useState(false)
  const closeConnect = useCallback(() => setConnectOpen(false), [])
  const closePaper = useCallback(() => setPaperOpen(false), [])

  return (
    <div className="page">
      <Header onConnect={() => setConnectOpen(true)} />
      <main id="main">
        <Hero />
        <Gap />
        <Properties activeId={propertyId} onSelect={setPropertyId} />
        <HowItWorks />
        <Tokenomics />
        <SeedPlan />
        <Owners />
        <Waitlist />
        <WhitePaper onOpenReader={() => setPaperOpen(true)} />
      </main>
      <Footer onOpenPaper={() => setPaperOpen(true)} />
      <ConnectModal open={connectOpen} onClose={closeConnect} />
      <Modal
        open={paperOpen}
        title="White Paper v1.0"
        onClose={closePaper}
        wide
      >
        <WhitePaperReader />
      </Modal>
    </div>
  )
}
