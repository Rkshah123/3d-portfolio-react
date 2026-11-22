import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const CURSOR_PALETTES = {
  default: {
    dot: '#7fffd4',
    ring: 'rgba(127, 255, 212, 0.78)',
    trail: 'rgba(127, 255, 212, 0.24)',
  },
  lightTheme: {
    dot: '#5a4029',
    ring: 'rgba(90, 64, 41, 0.9)',
    trail: 'rgba(90, 64, 41, 0.32)',
  },
  lightThemeHover: {
    dot: '#f2e2c8',
    ring: 'rgba(242, 226, 200, 0.92)',
    trail: 'rgba(242, 226, 200, 0.34)',
  },
}

function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isLightTheme, setIsLightTheme] = useState(false)
  const [isHoveringLightTarget, setIsHoveringLightTarget] = useState(false)
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false,
  )

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const ringX = useSpring(cursorX, { stiffness: 220, damping: 22, mass: 0.45 })
  const ringY = useSpring(cursorY, { stiffness: 220, damping: 22, mass: 0.45 })
  const trailX = useSpring(cursorX, { stiffness: 95, damping: 22, mass: 0.95 })
  const trailY = useSpring(cursorY, { stiffness: 95, damping: 22, mass: 0.95 })

  const activePalette = isLightTheme
    ? isHoveringLightTarget
      ? CURSOR_PALETTES.lightThemeHover
      : CURSOR_PALETTES.lightTheme
    : CURSOR_PALETTES.default

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const onMediaChange = (event) => setEnabled(event.matches)

    media.addEventListener('change', onMediaChange)
    return () => media.removeEventListener('change', onMediaChange)
  }, [])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const syncThemeMode = () => {
      const lightModeEnabled = document.documentElement.classList.contains('light')
      setIsLightTheme(lightModeEnabled)
      if (!lightModeEnabled) {
        setIsHoveringLightTarget(false)
      }
    }

    syncThemeMode()
    const observer = new MutationObserver(syncThemeMode)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => observer.disconnect()
  }, [enabled])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    const handleMove = (event) => {
      const boundedX = Math.max(0, Math.min(event.clientX, window.innerWidth))
      const boundedY = Math.max(0, Math.min(event.clientY, window.innerHeight))

      cursorX.set(boundedX)
      cursorY.set(boundedY)

      if (isLightTheme) {
        const insideTargetBox = Boolean(
          event.target?.closest?.('.project-card, .certificate-card, .resume-card'),
        )
        setIsHoveringLightTarget(insideTargetBox)
      }

      if (!visible) {
        setVisible(true)
      }
    }

    const handleMouseOver = (event) => {
      const tag = event.target?.tagName?.toLowerCase()
      const clickable = ['a', 'button', 'input', 'textarea', 'label']
      setIsPointer(clickable.includes(tag) || Boolean(event.target?.closest('a,button,label')))
    }

    const hideCursor = () => {
      setVisible(false)
      setIsHoveringLightTarget(false)
    }
    const showCursor = () => setVisible(true)

    const handleVisibility = () => {
      if (document.hidden) {
        hideCursor()
      }
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('blur', hideCursor)
    document.addEventListener('visibilitychange', handleVisibility)
    document.documentElement.addEventListener('mouseleave', hideCursor)
    document.documentElement.addEventListener('mouseenter', showCursor)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('blur', hideCursor)
      document.removeEventListener('visibilitychange', handleVisibility)
      document.documentElement.removeEventListener('mouseleave', hideCursor)
      document.documentElement.removeEventListener('mouseenter', showCursor)
    }
  }, [cursorX, cursorY, enabled, isLightTheme, visible])

  if (!enabled) {
    return null
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[128] h-12 w-12 rounded-full blur-xl"
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.16 }}
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: activePalette.trail,
        }}
      />

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[129] rounded-full border"
        animate={{
          width: isPointer ? 42 : 28,
          height: isPointer ? 42 : 28,
          opacity: visible ? (isPointer ? 1 : 0.82) : 0,
        }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: activePalette.ring,
        }}
      />

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[130] h-2.5 w-2.5 rounded-full"
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.16 }}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: activePalette.dot,
        }}
      />
    </>
  )
}

export default CustomCursor
