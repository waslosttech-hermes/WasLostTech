import { useCallback, useState } from 'react'
import { Modal } from './Modal'

type ConnectModalProps = {
  open: boolean
  onClose: () => void
}

type Method = 'passkey' | 'wallet'

const methods: Array<{ id: Method; label: string; detail: string }> = [
  { id: 'passkey', label: 'Passkey / Email', detail: 'Account preview' },
  { id: 'wallet', label: 'Web3 Wallet', detail: 'Browser extension' },
]

export function ConnectModal({ open, onClose }: ConnectModalProps) {
  const [selected, setSelected] = useState<Method | null>(null)

  const handleClose = useCallback(() => {
    setSelected(null)
    onClose()
  }, [onClose])

  return (
    <Modal open={open} title="Connect" onClose={handleClose}>
      <p className="prose">
        Select a connection. This is a preview of the flow. WasLost is pre-launch, and no account
        or wallet session is created.
      </p>
      <div className="connect-options" style={{ marginTop: '1.1rem' }}>
        {methods.map((method) => (
          <button
            key={method.id}
            type="button"
            className="connect-option"
            onClick={() => setSelected(method.id)}
          >
            <span>{method.label}</span>
            <span className="muted">{method.detail}</span>
          </button>
        ))}
      </div>
      {selected ? (
        <p className="preview-note" role="status">
          {selected === 'passkey'
            ? 'Passkey and email selected. Account connections are not live yet, so no session was started.'
            : 'Web3 wallet selected. Browser wallet connection is not live yet, so no session was started.'}
        </p>
      ) : (
        <p className="preview-note">
          Choosing an option records a local preview only. No account is created.
        </p>
      )}
    </Modal>
  )
}
