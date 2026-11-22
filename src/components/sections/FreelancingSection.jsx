import { motion } from 'framer-motion'
import { AiOutlineRocket } from 'react-icons/ai'
import { services } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

function FreelancingSection() {
  return (
    <section id="freelancing" className="section-hover-trigger relative min-h-screen overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="light-hover-lights pointer-events-none absolute inset-0" />
      <div className="mx-auto w-full max-w-7xl">
        <SectionTitle eyebrow="Open To Work" title="Freelancing Services" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass rounded-2xl border border-white/15 p-5 transition hover:border-white/30 hover:shadow-neon"
            >
              <AiOutlineRocket className="mb-4 text-2xl text-neon" />
              <h3 className="font-display text-lg font-semibold text-white">{service}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FreelancingSection
