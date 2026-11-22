import { motion } from 'framer-motion'
import { openExternalUrl } from '../../utils/externalLink'

const baseClass =
  'light-flow-button group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300'

const variants = {
  primary:
    'border-neon/40 bg-white/10 text-white shadow-neon hover:-translate-y-0.5 hover:border-neon/80 hover:bg-white/15 hover:shadow-[0_0_30px_rgba(127,255,212,0.38)]',
  ghost:
    'border-white/20 bg-white/5 text-zinc-100 hover:border-white/50 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(148,163,184,0.25)]',
  ripple:
    'border-accent/50 bg-accent/15 text-white hover:border-accent/90 hover:bg-accent/25 hover:shadow-[0_0_26px_rgba(96,165,250,0.34)]',
}

function AnimatedButton({
  children,
  onClick,
  href,
  icon,
  className = '',
  variant = 'primary',
  disabled = false,
  type = 'button',
  ariaLabel,
}) {
  const classes = `${baseClass} ${variants[variant] ?? variants.primary} ${className}`

  const content = (
    <>
      {variant === 'ripple' ? (
        <span className="pointer-events-none absolute inset-0">
          <span className="absolute inset-0 m-auto h-9 w-9 rounded-full bg-accent/35 animate-ripple" />
        </span>
      ) : null}
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: disabled ? 1 : 1.04, y: disabled ? 0 : -2 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        href={href}
        onClick={(event) => {
          event.preventDefault()
          if (!disabled) {
            openExternalUrl(href)
          }
        }}
        className={classes}
        aria-label={ariaLabel}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.04, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </motion.button>
  )
}

export default AnimatedButton
