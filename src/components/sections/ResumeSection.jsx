import { useState } from 'react'
import { FiDownload } from 'react-icons/fi'
import { downloadFromUrl } from '../../utils/download'
import AnimatedButton from '../ui/AnimatedButton'
import Modal from '../ui/Modal'
import SectionTitle from '../ui/SectionTitle'

function ResumeSection() {
  const [showModal, setShowModal] = useState(false)

  const handleDownload = () => {
    downloadFromUrl('/downloads/resume/shahrukhc.pdf', 'shahrukhc.pdf')
    setShowModal(false)
  }

  return (
    <section id="resume" className="section-hover-trigger relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="light-hover-lights pointer-events-none absolute inset-0" />
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle eyebrow="Resume" title="Modern Resume Preview" />

        <div className="resume-card flow-ltr glass neon-border mx-auto max-w-4xl rounded-3xl border border-white/15 p-8 shadow-card">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">Shaharukh Khan</h3>
              <p className="mt-2 text-zinc-300">Software Developer</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Focused on developing robust backend services and polished frontend experiences. Skilled in Java,
                Spring, React, and performance-oriented engineering practices.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['React', 'Java', 'Spring', 'MySQL', 'Python', 'Data Structures'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <AnimatedButton
              variant="ripple"
              icon={<FiDownload />}
              onClick={() => setShowModal(true)}
              className="w-full px-5 py-4 sm:w-auto sm:min-w-[180px]"
            >
              Download Resume
            </AnimatedButton>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Download Resume"
        description="Do you want to download this resume file?"
        actions={
          <>
            <AnimatedButton variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </AnimatedButton>
            <AnimatedButton onClick={handleDownload}>Yes, Download</AnimatedButton>
          </>
        }
      />
    </section>
  )
}

export default ResumeSection
