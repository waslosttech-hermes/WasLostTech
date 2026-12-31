import { useCallback, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ConnectModal } from './ConnectModal'
import { Footer } from './Footer'
import { Header } from './Header'
import { Modal } from './Modal'
import { WhitePaperReader } from './WhitePaper'

export function SiteLayout() {
  const location = useLocation()
  const [connectOpen, setConnectOpen] = useState(false)
  const [paperOpen, setPaperOpen] = useState(false)
  const closeConnect = useCallback(() => setConnectOpen(false), [])
  const closePaper = useCallback(() => setPaperOpen(false), [])
  const isHome = location.pathname === '/'

  return (
    <div className="page">
      <Header onConnect={() => setConnectOpen(true)} solidAlways={!isHome} />
      <main id="main" className={isHome ? undefined : 'inner-main'}>
        <Outlet context={{ openPaper: () => setPaperOpen(true) }} />
      </main>
      <Footer onOpenPaper={() => setPaperOpen(true)} />
      <ConnectModal open={connectOpen} onClose={closeConnect} />
      <Modal open={paperOpen} title="White Paper v1.0" onClose={closePaper} wide>
        <WhitePaperReader />
      </Modal>
    </div>
  )
}
