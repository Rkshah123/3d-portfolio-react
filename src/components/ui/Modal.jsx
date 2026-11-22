import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { IoClose } from 'react-icons/io5'

function Modal({ isOpen, onClose, title, description, children, actions }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="glass neon-border relative max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 pb-8 shadow-card sm:rounded-2xl sm:pb-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-3 top-3 rounded-lg border border-white/20 p-2 text-zinc-300 transition hover:border-white/40 hover:text-white"
            >
              <IoClose className="text-lg" />
            </button>
            <h3 className="font-display pr-12 text-2xl font-semibold text-zinc-100">{title}</h3>
            {description ? <p className="mt-2 text-sm text-zinc-300">{description}</p> : null}
            {children ? <div className="mt-5">{children}</div> : null}
            {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default Modal
