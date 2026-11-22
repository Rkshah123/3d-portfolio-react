import { motion, useScroll, useTransform } from 'framer-motion'
import { HiArrowLongDown } from 'react-icons/hi2'
import { developer } from '../../data/portfolioData'
import useTypewriter from '../../hooks/useTypewriter'
import AnimatedButton from '../ui/AnimatedButton'

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function HeroSection() {
  const typedText = useTypewriter(developer.tagline)
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 700], [0, 80])
  const introY = useTransform(scrollY, [0, 700], [0, 45])

  return (
    <section id="hero" className="relative flex min-h-screen items-center px-4 pb-24 pt-28 sm:px-6 sm:pt-24 lg:px-8">
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_76%_14%,rgba(96,165,250,0.28),transparent_38%),radial-gradient(circle_at_6%_35%,rgba(127,255,212,0.2),transparent_33%)]"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-neon/20 blur-2xl" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            className="glass relative rounded-[2rem] border border-white/20 p-4 shadow-card"
          >
            <img
              src={developer.photo}
              alt="Shaharukh Khan profile"
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
              loading="eager"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: introY }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="max-w-2xl"
        >
          <motion.p variants={item} className="text-sm uppercase tracking-[0.36em] text-zinc-400">
            Welcome to my Portfolio
          </motion.p>
          <motion.h1 variants={item} className="font-display mt-5 text-4xl font-bold leading-tight sm:text-6xl">
            <span className="text-gradient">{developer.name}</span>
          </motion.h1>
          <motion.h2 variants={item} className="font-display mt-4 text-2xl font-medium text-zinc-200 sm:text-3xl">
            {developer.title}
          </motion.h2>

          <motion.div variants={item} className="mt-8 min-h-[3rem]">
            <p className="text-lg text-zinc-200 sm:text-xl">
              {typedText}
              <span className="ml-1 inline-block h-6 w-[2px] translate-y-1 animate-pulse bg-neon" />
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <AnimatedButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </AnimatedButton>
            <AnimatedButton variant="ghost" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Let&apos;s Connect
            </AnimatedButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-white/25 bg-white/5 p-2 text-zinc-200"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to next section"
      >
        <HiArrowLongDown className="text-xl" />
      </motion.button>
    </section>
  )
}

export default HeroSection
