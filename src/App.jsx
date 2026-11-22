import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import CustomCursor from './components/effects/CustomCursor'
import ScrollProgress from './components/effects/ScrollProgress'
import WorldMapOverlay from './components/effects/WorldMapOverlay'
import NotFound from './pages/NotFound'
import PortfolioPage from './pages/PortfolioPage'

const ThreeBackground = lazy(() => import('./components/effects/ThreeBackground'))
const THEME_KEY = 'portfolio-theme'

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function AnimatedRoutes({ theme, onToggleTheme }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <PortfolioPage theme={theme} onToggleTheme={onToggleTheme} />
            </motion.div>
          }
        />
        <Route
          path="*"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <NotFound />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
    return getSystemTheme()
  })

  const [isThemeManual, setIsThemeManual] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_KEY)
    return savedTheme === 'light' || savedTheme === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')

    if (isThemeManual) {
      localStorage.setItem(THEME_KEY, theme)
    } else {
      localStorage.removeItem(THEME_KEY)
    }
  }, [isThemeManual, theme])

  useEffect(() => {
    if (isThemeManual) {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
    const onSystemThemeChange = (event) => {
      setTheme(event.matches ? 'light' : 'dark')
    }

    mediaQuery.addEventListener('change', onSystemThemeChange)
    return () => mediaQuery.removeEventListener('change', onSystemThemeChange)
  }, [isThemeManual])

  const handleToggleTheme = () => {
    setIsThemeManual(true)
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-base text-zinc-100">
      {theme === 'dark' ? (
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      ) : null}
      <WorldMapOverlay />
      <div className="pointer-events-none fixed inset-0 -z-10 grid-glow opacity-30" />
      <ScrollProgress />
      <CustomCursor />
      <AnimatedRoutes theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  )
}

export default App
