import { useEffect, useState } from 'react'
import { HiOutlineX } from 'react-icons/hi'
import { FiLogOut, FiMoon, FiSun } from 'react-icons/fi'
import { App } from '@capacitor/app'
import { navLinks } from '../../data/portfolioData'
import Modal from '../ui/Modal'

function scrollToSection(id) {
  const section = document.getElementById(id)
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function isDesktopWidth() {
  return typeof window !== 'undefined' && window.innerWidth >= 1024
}

function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('hero')
  const [open, setOpen] = useState(false)
  const [showExitModal, setShowExitModal] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-45% 0px -45% 0px',
      },
    )

    navLinks.forEach((link) => {
      const target = document.getElementById(link.id)
      if (target) {
        observer.observe(target)
      }
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const handleClose = () => {
    setOpen(false)
  }

  // Logo icon (mobile): opens the side panel only. On desktop the brand area
  // keeps its original single behaviour of scrolling to the hero.
  const handleLogoClick = () => {
    if (isDesktopWidth()) {
      scrollToSection('hero')
    } else {
      document.body.style.overflow = ''
      setOpen(true)
    }
  }

  // "My Portfolio" text: returns to the Home Page at the very top from
  // anywhere. No active/pressed/highlighted state is shown afterwards.
  const handleGoHome = () => {
    if (isDesktopWidth()) {
      scrollToSection('hero')
    } else {
      document.body.style.overflow = ''
      setOpen(false)
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 60)
    }
  }

  const handleConfirmExit = () => {
    setShowExitModal(false)
    // Exits the Android app; on web this falls back harmlessly.
    try {
      App.exitApp()
    } catch {
      window.close()
    }
  }

  const handleNavigate = (id) => {
    // Close first (the scroll-lock effect releases body overflow on cleanup),
    // then scroll after a short delay so smooth scrolling is not blocked
    // while the lock is being released.
    setOpen(false)
    window.setTimeout(() => {
      scrollToSection(id)
    }, 60)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] px-4 pt-[max(2.25rem,calc(env(safe-area-inset-top)+0.5rem))] sm:pt-4">
        <div className="mx-auto max-w-7xl">
          <div className="glass flex items-center justify-between rounded-2xl border border-white/15 px-4 py-3 shadow-card sm:px-6">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleLogoClick}
                className="focus:outline-none"
                style={{ WebkitTapHighlightColor: 'transparent' }}
                aria-label={isDesktopWidth() ? 'Go to home' : 'Open menu'}
              >
                <img
                  src="/zyro.png"
                  alt="My Portfolio logo"
                  className="h-7 w-7 rounded-lg object-cover sm:h-8 sm:w-8"
                />
              </button>
              <button
                type="button"
                onClick={handleGoHome}
                className="font-display text-base font-semibold tracking-wide text-white focus:outline-none sm:text-lg"
                style={{ WebkitTapHighlightColor: 'transparent' }}
                aria-label="Go to home"
              >
                <span>My Portfolio</span>
              </button>
            </div>

            <nav className="hidden items-center gap-2 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className={`nav-link rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    activeSection === link.id
                      ? 'bg-white/15 text-white'
                      : 'text-zinc-300 hover:bg-white/10 hover:text-neon'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {/* Theme toggle stays in the header on desktop only; on mobile it
                  lives exclusively inside the side panel. */}
              <button
                type="button"
                onClick={onToggleTheme}
                className="hidden rounded-lg border border-white/20 p-2 text-white transition hover:border-white/40 hover:bg-white/10 lg:block"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <FiMoon className="text-lg" /> : <FiSun className="text-lg" />}
              </button>

              {/* Exit button: top-right on mobile only, same slot and size as
                  before. Desktop remains unchanged. */}
              <button
                type="button"
                onClick={() => setShowExitModal(true)}
                className="rounded-lg border border-[#a04545] bg-[#800000] p-2 text-white shadow-[0_0_14px_rgba(128,0,0,0.45)] transition focus:outline-none hover:border-[#c25b5b] hover:bg-[#9b1c1c] lg:hidden"
                style={{ WebkitTapHighlightColor: 'transparent' }}
                aria-label="Exit app"
              >
                <FiLogOut className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile side panel: always mounted, animated with CSS transitions so it
          works reliably even when frames are throttled. Hidden at lg and up. */}
      <div
        className={`fixed inset-0 z-[101] bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside
        id="zyro-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Zyro navigation"
        aria-hidden={!open}
        className={`fixed bottom-0 left-0 top-0 z-[102] flex w-[84%] max-w-xs flex-col glass border-r border-white/15 shadow-card transition-transform duration-300 ease-out lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
          paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          visibility: open ? 'visible' : 'hidden',
          transitionProperty: 'transform, visibility',
        }}
      >
        <div className="flex items-center justify-between px-5 pb-5">
          <div className="flex items-center gap-3">
            <img
              src="/zyro.png"
              alt="My Portfolio logo"
              className="h-9 w-9 rounded-xl object-cover"
            />
            <span className="font-display text-lg font-semibold text-white">My Portfolio</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-white/20 p-2 text-zinc-300 transition hover:border-white/40 hover:text-white"
            aria-label="Close menu"
          >
            <HiOutlineX className="text-xl" />
          </button>
        </div>

        <div className="h-px bg-white/10" />

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavigate(link.id)}
              className={`nav-link flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-white/15 text-white'
                  : 'text-zinc-300 hover:bg-white/10 hover:text-neon'
              }`}
            >
              {link.label}
              {activeSection === link.id ? (
                <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </nav>

        <div className="h-px bg-white/10" />

        <div className="flex items-center justify-between px-5 pt-4">
          <span className="text-xs uppercase tracking-[0.24em] text-zinc-500">
            Shaharukh Khan
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-white/20 p-2 text-white transition hover:border-white/40 hover:bg-white/10"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FiMoon className="text-lg" /> : <FiSun className="text-lg" />}
          </button>
        </div>
      </aside>

      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="Exit"
        description="Do you want to exit from this app?"
        actions={
          <>
            <button
              type="button"
              onClick={() => setShowExitModal(false)}
              className="light-flow-button inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold tracking-wide text-zinc-100 transition-all duration-300 hover:border-white/50 hover:bg-white/10"
            >
              No
            </button>
            <button
              type="button"
              onClick={handleConfirmExit}
              className="light-flow-button inline-flex items-center justify-center gap-2 rounded-xl border border-[#a04545] bg-[#800000] px-5 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_0_18px_rgba(128,0,0,0.45)] transition-all duration-300 hover:border-[#c25b5b] hover:bg-[#9b1c1c]"
            >
              <FiLogOut />
              Yes
            </button>
          </>
        }
      />
    </>
  )
}

export default Navbar
