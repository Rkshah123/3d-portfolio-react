import { motion } from 'framer-motion'

function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      {eyebrow ? (
        <motion.span
          whileHover={{ scale: 1.04 }}
          className="mb-3 inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-zinc-300"
        >
          {eyebrow}
        </motion.span>
      ) : null}
      <motion.h2
        whileInView={{ scale: [0.98, 1] }}
        transition={{ duration: 0.4 }}
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description ? <p className="mt-4 text-zinc-300">{description}</p> : null}
    </motion.div>
  )
}

export default SectionTitle
