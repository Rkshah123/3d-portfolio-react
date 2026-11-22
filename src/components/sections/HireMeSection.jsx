import { developer } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

function HireMeSection() {
  return (
    <section id="hire-me" className="relative px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle eyebrow="Hire Me" title="Hire Me" />

        <div className="glass neon-border mx-auto max-w-4xl rounded-3xl border border-white/15 p-6 shadow-card sm:p-8">
          <div className="grid gap-4 text-sm sm:text-base">
            <p className="text-white">
              <span className="font-semibold text-white">Mobile Number:</span>{' '}
              <span className="text-white">{developer.phone}</span>
            </p>
            <p className="text-white">
              <span className="font-semibold text-white">WhatsApp Number:</span>{' '}
              <span className="text-white">{developer.whatsapp}</span>
            </p>
            <p className="text-white">
              <span className="font-semibold text-white">Email ID:</span>{' '}
              <span className="text-white">{developer.email}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HireMeSection
