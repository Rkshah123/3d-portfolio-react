import { motion, useScroll, useSpring } from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  })

  return (
    <motion.div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[110] h-1 origin-left bg-gradient-to-r from-accent via-cyan-300 to-neon"
      style={{ scaleX }}
    />
  )
}

export default ScrollProgress
