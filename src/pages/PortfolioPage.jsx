import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import CertificationsSection from '../components/sections/CertificationsSection'
import ContactSection from '../components/sections/ContactSection'
import ExperienceSection from '../components/sections/ExperienceSection'
import FreelancingSection from '../components/sections/FreelancingSection'
import HeroSection from '../components/sections/HeroSection'
import HireMeSection from '../components/sections/HireMeSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import ResumeSection from '../components/sections/ResumeSection'
import SkillsSection from '../components/sections/SkillsSection'

function PortfolioPage({ theme, onToggleTheme }) {
  return (
    <div className="relative">
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />

      <main className="relative z-10">
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <FreelancingSection />
        <CertificationsSection />
        <ResumeSection />
        <HireMeSection />
        <ContactSection />
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-white/10 px-4 py-7 text-center text-xs uppercase tracking-[0.24em] text-zinc-500"
      >
        Shaharukh Khan • Software Developer
      </motion.footer>
    </div>
  )
}

export default PortfolioPage
