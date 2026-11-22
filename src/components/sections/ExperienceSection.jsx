import { motion } from 'framer-motion'
import { experience } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

function ExperienceSection() {
  return (
    <section id="experience" className="section-hover-trigger relative min-h-screen overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="light-hover-lights pointer-events-none absolute inset-0" />
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle
          eyebrow="Experience"
          title="Professional Journey"
        />

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent md:block" />

          <div className="space-y-10">
            {experience.map((item, index) => {
              const isLeft = index % 2 === 0

              return (
                <motion.article
                  key={`${item.company}-${item.role}`}
                  initial={{ opacity: 0, x: isLeft ? -70 : 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className={`relative flex ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  <div className="glass group w-full rounded-2xl border border-white/15 p-6 transition hover:-translate-y-1 hover:border-white/25 hover:shadow-neon md:w-[46%]">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-white">{item.role}</h3>
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-zinc-300">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-400">{item.company}</p>
                    <ul className="space-y-2 text-sm text-zinc-200">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="journey-item flex gap-2 rounded-md px-1 py-0.5 transition">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="absolute left-1/2 top-7 hidden h-4 w-4 -translate-x-1/2 rounded-full border border-white/30 bg-black shadow-neon md:block" />
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
