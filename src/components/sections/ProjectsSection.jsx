import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../../data/portfolioData'
import AnimatedButton from '../ui/AnimatedButton'
import SectionTitle from '../ui/SectionTitle'
import TiltCard from '../ui/TiltCard'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function ProjectsSection() {
  const liveCount = projects.filter((project) => Boolean(project.live)).length

  return (
    <section
      id="projects"
      className="section-hover-trigger relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="ambient-lights pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected Work"
          description="Production projects across web, desktop, mobile, games, security, and machine learning."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-zinc-300">
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
            {projects.length} Projects
          </span>
          <span className="rounded-full border border-neon/25 bg-neon/10 px-3.5 py-1.5 text-neon">
            {liveCount} Live Demos
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
            Web · Desktop · Mobile · Games · ML
          </span>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project, idx) => (
            <motion.div key={project.title} variants={item} className="h-full">
              <TiltCard className="h-full">
                <article
                  className={`project-card ${
                    idx % 2 === 0 ? 'flow-ltr' : 'flow-rtl'
                  } glass group flex h-full flex-col rounded-2xl border border-white/15 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-neon sm:p-6`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-300">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-neon/25 bg-neon/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-neon">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-white sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={`${project.title}-${tech}`}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {project.live ? (
                      <AnimatedButton
                        href={project.live}
                        variant="primary"
                        icon={<FiExternalLink />}
                        className="px-3.5 py-2 text-xs"
                        ariaLabel={`Open the live demo of ${project.title}`}
                      >
                        Live Demo
                      </AnimatedButton>
                    ) : null}

                    {project.github ? (
                      <AnimatedButton
                        href={project.github}
                        variant="ghost"
                        icon={<FiGithub />}
                        className="px-3.5 py-2 text-xs"
                        ariaLabel={`Open the GitHub repository of ${project.title}`}
                      >
                        GitHub
                      </AnimatedButton>
                    ) : null}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection
