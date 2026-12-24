import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Lock, Printer, Star, Unlock, X } from 'lucide-react'
import { CV_PROJECTS } from '../data/resumeData'
import { PrintResume, type CvPrintOptions } from './PrintResume'
import { useGitHubRepoMeta } from '../hooks/useGitHubRepoMeta'
import type { Lang } from '../contexts/languageCtx'

const PHONE_UNLOCK_HASH = '3b0016f099436bc9c1282b58791df2caec62e27474fed1a594de77b6846e9056'

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value)
  const buffer = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

interface CvBuilderModalProps {
  isOpen: boolean
  onClose: () => void
  options: CvPrintOptions
  onChangeOptions: (next: CvPrintOptions) => void
  uiLang: Lang
}

export const CvBuilderModal: React.FC<CvBuilderModalProps> = ({
  isOpen,
  onClose,
  options,
  onChangeOptions,
  uiLang,
}) => {
  const isVi = uiLang === 'vi'
  const repoMeta = useGitHubRepoMeta()
  const [showPassPrompt, setShowPassPrompt] = useState(false)
  const [passInput, setPassInput] = useState('')
  const [passError, setPassError] = useState(false)

  const handleUnlockPhone = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    try {
      const hashed = await sha256Hex(passInput.trim())
      if (hashed === PHONE_UNLOCK_HASH) {
        onChangeOptions({ ...options, showPhone: true })
        setShowPassPrompt(false)
        setPassInput('')
        setPassError(false)
      } else {
        setPassError(true)
      }
    } catch {
      setPassError(true)
    }
  }

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const toggleProject = (id: string) => {
    const exists = options.selectedIds.includes(id)
    const nextIds = exists
      ? options.selectedIds.filter((item) => item !== id)
      : [...options.selectedIds, id]
    if (nextIds.length === 0) return
    onChangeOptions({ ...options, selectedIds: nextIds })
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="relative z-10 w-full max-w-6xl max-h-[92vh] rounded-2xl bg-[#fbfaf6] border border-black/12 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-black/10 flex items-center justify-between gap-4 bg-[#f4f1ea]">
              <div>
                <h2 className="font-display font-bold text-lg text-[#141414]">
                  {isVi ? 'CV Builder & Xem trước bản in (1 trang A4)' : 'CV Builder & Print Preview (1-Page A4)'}
                </h2>
                <p className="text-[11px] text-[#6b675f]">
                  {isVi
                    ? 'Tùy chọn dự án và ngôn ngữ trước khi in. Đã tắt header/footer trình duyệt.'
                    : 'Choose projects and language before printing. Browser headers/footers disabled via @page margin: 0.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full hover:bg-black/6 flex items-center justify-center cursor-pointer"
                aria-label="Close CV Builder"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Split */}
            <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left Controls */}
              <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/10 p-5 overflow-y-auto space-y-5 bg-[#fbfaf6]">
                {/* CV Language */}
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6b675f] mb-2">
                    {isVi ? 'Ngôn ngữ CV' : 'CV Language'}
                  </span>
                  <div className="inline-flex p-1 rounded-full bg-black/5 border border-black/8">
                    {(['en', 'vi'] as Lang[]).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => onChangeOptions({ ...options, lang: l })}
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          options.lang === l
                            ? 'bg-[#141414] text-[#f4f1ea]'
                            : 'text-[#524f49] hover:text-[#141414]'
                        }`}
                      >
                        {l === 'en' ? 'English' : 'Tiếng Việt'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Display Toggles */}
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6b675f] mb-2">
                    {isVi ? 'Thông tin hiển thị' : 'Header Details'}
                  </span>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2.5 text-xs font-medium text-[#141414] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={options.showAvatar}
                        onChange={(e) => onChangeOptions({ ...options, showAvatar: e.target.checked })}
                        className="accent-[#141414] w-4 h-4 rounded"
                      />
                      <span>{isVi ? 'Hiển thị ảnh thẻ (/avt.jpg)' : 'Show avatar photo (/avt.jpg)'}</span>
                    </label>
                    <label className="flex items-center gap-2.5 text-xs font-medium text-[#141414] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={options.showDob}
                        onChange={(e) => onChangeOptions({ ...options, showDob: e.target.checked })}
                        className="accent-[#141414] w-4 h-4 rounded"
                      />
                      <span>{isVi ? 'Hiển thị ngày sinh (26/06/2005)' : 'Show date of birth (26/06/2005)'}</span>
                    </label>

                    {/* Password-protected Phone Number Toggle */}
                    <div className="pt-1.5">
                      {options.showPhone ? (
                        <button
                          type="button"
                          onClick={() => onChangeOptions({ ...options, showPhone: false })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors cursor-pointer"
                        >
                          <Unlock size={13} />
                          <span>{isVi ? 'Đang hiện SĐT · Bấm để ẩn' : 'Phone visible · Click to hide'}</span>
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => {
                              setShowPassPrompt((v) => !v)
                              setPassError(false)
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/5 hover:bg-black/10 border border-black/12 text-[#141414] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Lock size={13} />
                            <span>{isVi ? 'Hiện SĐT (cần mật khẩu)' : 'Show phone number (locked)'}</span>
                          </button>

                          {showPassPrompt && (
                            <form onSubmit={handleUnlockPhone} className="flex items-center gap-1.5">
                              <input
                                type="password"
                                value={passInput}
                                onChange={(e) => {
                                  setPassInput(e.target.value)
                                  setPassError(false)
                                }}
                                placeholder={isVi ? 'Nhập mật khẩu...' : 'Enter password...'}
                                className="flex-1 min-w-0 h-8 px-2.5 rounded-lg bg-white border border-black/20 text-xs text-[#141414] outline-none focus:border-[#141414]"
                                autoFocus
                              />
                              <button
                                type="submit"
                                className="h-8 px-3 rounded-lg bg-[#141414] hover:bg-[#2a2a2a] text-[#f4f1ea] text-xs font-semibold shrink-0 cursor-pointer"
                              >
                                {isVi ? 'Mở' : 'Unlock'}
                              </button>
                            </form>
                          )}

                          {passError && (
                            <p className="text-[11px] text-rose-600 font-medium">
                              {isVi ? 'Mật khẩu không đúng.' : 'Incorrect password.'}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Picker */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6b675f]">
                      {isVi
                        ? `Chọn dự án (${options.selectedIds.length}/${CV_PROJECTS.length})`
                        : `Select Projects (${options.selectedIds.length}/${CV_PROJECTS.length})`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeOptions({
                          ...options,
                          selectedIds: CV_PROJECTS.filter((p) => p.defaultSelected).map((p) => p.id),
                        })
                      }
                      className="text-[10px] font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      {isVi ? 'Mặc định (3)' : 'Reset (3)'}
                    </button>
                  </div>

                  <div className="space-y-2">
                    {CV_PROJECTS.map((project) => {
                      const checked = options.selectedIds.includes(project.id)
                      const meta = project.repoName ? repoMeta[project.repoName] : undefined
                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => toggleProject(project.id)}
                          className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                            checked
                              ? 'bg-white border-[#141414] shadow-xs'
                              : 'bg-black/[0.02] border-black/10 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                              checked
                                ? 'bg-[#141414] border-[#141414] text-white'
                                : 'bg-white border-black/25'
                            }`}
                          >
                            {checked && <Check size={11} strokeWidth={3} />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#141414] leading-snug">
                              {project.title[options.lang]}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px] font-mono text-[#6b675f]">
                              <span>{project.period}</span>
                              {project.isEnterprise && (
                                <span className="px-1.5 py-0.2 rounded bg-black/6 text-[#141414]">
                                  Enterprise
                                </span>
                              )}
                              {meta && (
                                <span className="inline-flex items-center gap-0.5 text-amber-700">
                                  <Star size={10} />
                                  {meta.stars}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="w-full h-11 rounded-full bg-[#141414] hover:bg-[#2a2a2a] text-[#f4f1ea] text-sm font-semibold flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
                  >
                    <Printer size={16} />
                    <span>{isVi ? 'In / Lưu thành PDF (1 trang A4)' : 'Print / Save as PDF (1-Page A4)'}</span>
                  </button>
                  <p className="text-[10px] text-[#86827a] mt-2 text-center">
                    {isVi
                      ? 'Mẹo: Nếu trình duyệt vẫn hiện ngày/URL, hãy bỏ chọn "Headers and footers" trong hộp thoại in.'
                      : 'Tip: If your browser still prints date/URL, uncheck "Headers and footers" in the print dialog.'}
                  </p>
                </div>
              </div>

              {/* Right Live A4 Preview */}
              <div className="lg:col-span-8 bg-[#e7e2d7] p-4 sm:p-6 overflow-auto flex justify-center items-start">
                <div className="cv-preview-frame shadow-2xl bg-white">
                  <PrintResume options={options} preview />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
