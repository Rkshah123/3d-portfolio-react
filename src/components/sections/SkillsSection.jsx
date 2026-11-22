import { motion } from 'framer-motion'
import { FiCpu, FiDatabase, FiLayout, FiServer } from 'react-icons/fi'
import { skills } from '../../data/portfolioData'
import { openExternalUrl } from '../../utils/externalLink'
import SectionTitle from '../ui/SectionTitle'

const categoryGlow = {
  Frontend: 'from-blue-400/35 to-cyan-300/35',
  Backend: 'from-emerald-400/35 to-teal-300/35',
  Database: 'from-indigo-400/35 to-blue-300/35',
  'Programming & Core': 'from-zinc-300/30 to-zinc-500/30',
}

const categoryMeta = {
  Frontend: { icon: FiLayout, label: 'Interfaces & client-side engineering' },
  Backend: { icon: FiServer, label: 'APIs & server-side systems' },
  Database: { icon: FiDatabase, label: 'Relational data modelling' },
  'Programming & Core': { icon: FiCpu, label: 'Languages & core fundamentals' },
}

const ORBIT_DURATION_SECONDS = 22

const groupedSkills = skills.reduce((acc, skill) => {
  acc[skill.category] = [...(acc[skill.category] || []), skill.name]
  return acc
}, {})

const skillByName = new Map(skills.map((skill) => [skill.name, skill]))

function SkillsSection() {
  const outerSkills = ['ReactJS', 'JavaScript', 'TypeScript', 'Node.js', 'Java', 'Spring', 'Python']
  const innerSkills = ['HTML', 'CSS', 'MySQL', 'PostgreSQL', 'C', 'C++', 'Kotlin']

  const renderRing = (ringSkills, ringClass, offsetDeg = 0) =>
    ringSkills.map((name, subIndex) => {
      const skill = skillByName.get(name)
      if (!skill) {
        return null
      }

      const startAngle = `${(360 / ringSkills.length) * subIndex + offsetDeg}deg`
      const delay = `${-(ORBIT_DURATION_SECONDS / ringSkills.length) * subIndex}s`

      return (
        <div
          key={skill.name}
          className="orbit-ring"
          style={{
            '--start-angle': startAngle,
            '--orbit-delay': delay,
          }}
        >
          <div className={`orbit-translator ${ringClass}`}>
            <a
              href={skill.wiki}
              onClick={(event) => {
                event.preventDefault()
                openExternalUrl(skill.wiki)
              }}
              className="orbit-node group"
              aria-label={`${skill.name} - ${skill.category}`}
            >
              <span className="orbit-chip">{skill.name}</span>
              <span className="orbit-tooltip">{skill.category}</span>
            </a>
          </div>
        </div>
      )
    })

  return (
    <section
      id="skills"
      className="section-hover-trigger relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="light-hover-lights pointer-events-none absolute inset-0" />
      <div className="mx-auto w-full max-w-7xl">
        <SectionTitle
          eyebrow="Skills"
          title="Skills & Technologies"
          description="The languages, frameworks, and tools I use to build and ship complete products."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="glass neon-border relative mx-auto h-[360px] w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 sm:h-[420px] lg:h-[480px]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />
            <div className="orbit-guide orbit-guide-outer" aria-hidden="true" />
            <div className="orbit-guide orbit-guide-inner" aria-hidden="true" />
            <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/70 text-center backdrop-blur-md">
              <div>
                <p className="font-display text-2xl font-bold text-white">{skills.length}</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">Skills</p>
              </div>
            </div>

            {renderRing(outerSkills, 'ring-outer')}
            <div className="hidden lg:block">{renderRing(innerSkills, 'ring-inner', 180 / innerSkills.length)}</div>

            <p className="pointer-events-none absolute bottom-3 left-0 right-0 hidden text-center text-[10px] uppercase tracking-[0.22em] text-zinc-500 sm:block">
              Hover a skill to see its category
            </p>
          </div>

          <div className="grid gap-4">
            {Object.entries(groupedSkills).map(([category, names], index) => {
              const meta = categoryMeta[category] ?? categoryMeta['Programming & Core']
              const Icon = meta.icon

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass rounded-2xl border border-white/15 p-5 transition hover:border-white/30 hover:shadow-neon"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-gradient-to-br text-white ${categoryGlow[category]}`}
                    >
                      <Icon className="text-lg" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
                        {category}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {names.length} technologies · {meta.label}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {names.map((name) => (
                      <span
                        key={`${category}-${name}`}
                        className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
