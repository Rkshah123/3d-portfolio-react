import { motion } from 'framer-motion'
import { FiDownload, FiExternalLink } from 'react-icons/fi'
import { certifications } from '../../data/portfolioData'
import { downloadFromUrl } from '../../utils/download'
import AnimatedButton from '../ui/AnimatedButton'
import SectionTitle from '../ui/SectionTitle'
import TiltCard from '../ui/TiltCard'

function CertificationsSection() {
  return (
    <section id="certifications" className="section-hover-trigger relative min-h-screen overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="light-hover-lights pointer-events-none absolute inset-0" />
      <div className="mx-auto w-full max-w-7xl">
        <SectionTitle eyebrow="Certifications" title="Verified Learning & Credentials" />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certificate, index) => (
            <TiltCard key={certificate.name} className="h-full">
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                className={`certificate-card ${index % 2 === 0 ? 'flow-ltr' : 'flow-rtl'} glass neon-border h-full rounded-2xl border border-white/15 p-5 transition hover:shadow-neon`}
              >
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{certificate.organization}</p>
                <h3 className="font-display mt-3 text-xl font-semibold text-white">{certificate.name}</h3>
                <p className="mt-3 text-sm text-zinc-300">{certificate.dateRange}</p>
                <span className="mt-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-zinc-200">
                  {certificate.year}
                </span>

                <div className="mt-6 flex flex-wrap gap-2">
                  <AnimatedButton
                    href={certificate.viewUrl}
                    variant="ghost"
                    icon={<FiExternalLink />}
                    className="px-3 py-2 text-xs"
                  >
                    View Certificate
                  </AnimatedButton>
                  <AnimatedButton
                    variant="primary"
                    icon={<FiDownload />}
                    className="px-3 py-2 text-xs"
                    onClick={() => downloadFromUrl(certificate.downloadUrl, certificate.downloadName)}
                  >
                    Download
                  </AnimatedButton>
                </div>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection
