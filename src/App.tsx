import { useState, useEffect } from 'react'
import { FolioRoom } from './components/FolioRoom'
import { SupportModal } from './components/SupportModal'
import { DevTerminal } from './components/DevTerminal'
import { MiniGameModal } from './components/MiniGameModal'
import { PrintResume } from './components/PrintResume'

export default function App() {
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)
  const [isGameOpen, setIsGameOpen] = useState(false)

  // Keyboard shortcut Ctrl+K / Cmd+K to open DevTerminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsTerminalOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <FolioRoom
        onOpenSupport={() => setIsSupportOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenGame={() => setIsGameOpen(true)}
      />

      {/* Modals */}
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
      <DevTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenSupport={() => {
          setIsTerminalOpen(false)
          setIsSupportOpen(true)
        }}
        onOpenGame={() => {
          setIsTerminalOpen(false)
          setIsGameOpen(true)
        }}
      />
      <MiniGameModal isOpen={isGameOpen} onClose={() => setIsGameOpen(false)} />
      <PrintResume />
    </>
  )
}
