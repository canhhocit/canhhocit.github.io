import { useState, useEffect } from 'react'
import { LanguageProvider } from './contexts/LanguageContext'
import { useLanguage } from './contexts/useLanguage'
import { FolioRoom } from './components/FolioRoom'
import { SupportModal } from './components/SupportModal'
import { DevTerminal } from './components/DevTerminal'
import { MiniGameModal } from './components/MiniGameModal'
import { PrintResume, type CvPrintOptions } from './components/PrintResume'
import { CvBuilderModal } from './components/CvBuilderModal'
import { CV_PROJECTS } from './data/resumeData'

function AppShell() {
  const { lang } = useLanguage()
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)
  const [isGameOpen, setIsGameOpen] = useState(false)
  const [isCvOpen, setIsCvOpen] = useState(false)

  const [cvOptions, setCvOptions] = useState<CvPrintOptions>({
    lang: 'en',
    selectedIds: CV_PROJECTS.filter((p) => p.defaultSelected).map((p) => p.id),
    showAvatar: true,
    showDob: true,
    showPhone: false,
  })

  const openCvBuilder = () => {
    setCvOptions((prev) => ({ ...prev, lang }))
    setIsCvOpen(true)
  }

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
        onOpenCvBuilder={openCvBuilder}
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
      <CvBuilderModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        options={cvOptions}
        onChangeOptions={setCvOptions}
        uiLang={lang}
      />
      <PrintResume options={cvOptions} />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  )
}
