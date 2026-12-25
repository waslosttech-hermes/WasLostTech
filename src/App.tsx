import { useCallback, useState } from 'react'
import { Calculator } from './components/Calculator'
import { ConnectModal } from './components/ConnectModal'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Modal } from './components/Modal'
import { Owners } from './components/Owners'
import { Properties } from './components/Properties'
import { WhitePaper, WhitePaperReader } from './components/WhitePaper'
import type { PropertyId } from './data'

export default function App() {
  const [propertyId, setPropertyId] = useState<PropertyId>('alpine')
  const [connectOpen, setConnectOpen] = useState(false)
  const [paperOpen, setPaperOpen] = useState(false)
  const closeConnect = useCallback(() => setConnectOpen(false), [])
  const closePaper = useCallback(() => setPaperOpen(false), [])

  return (
    <div className="page">
      <Header onConnect={() => setConnectOpen(true)} />
      <main id="main">
        <Hero activeId={propertyId} onSelect={setPropertyId} />
        <Properties />
        <Calculator propertyId={propertyId} onPropertyChange={setPropertyId} />
        <HowItWorks />
        <Owners />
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
