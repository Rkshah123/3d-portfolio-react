import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

function TiltCard({ children, className = '' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), {
    stiffness: 170,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), {
    stiffness: 170,
    damping: 18,
  })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = event.clientX - rect.left - rect.width / 2
    const py = event.clientY - rect.top - rect.height / 2

    x.set((px / rect.width) * 200)
    y.set((py / rect.height) * 200)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default TiltCard
