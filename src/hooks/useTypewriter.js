import { useEffect, useState } from 'react'

const DEFAULT_TYPING_SPEED = 80
const DEFAULT_DELETING_SPEED = 35
const DEFAULT_PAUSE = 1300

function useTypewriter(phrases = []) {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!phrases.length) {
      return undefined
    }

    const currentPhrase = phrases[phraseIndex % phrases.length]
    const isPhraseComplete = text === currentPhrase
    const isPhraseCleared = text.length === 0

    const nextDelay = isDeleting ? DEFAULT_DELETING_SPEED : DEFAULT_TYPING_SPEED

    let timeoutDelay = nextDelay
    if (!isDeleting && isPhraseComplete) {
      timeoutDelay = DEFAULT_PAUSE
    }

    const timer = setTimeout(() => {
      if (!isDeleting && isPhraseComplete) {
        setIsDeleting(true)
        return
      }

      if (isDeleting && isPhraseCleared) {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
        return
      }

      const nextText = isDeleting
        ? currentPhrase.slice(0, text.length - 1)
        : currentPhrase.slice(0, text.length + 1)

      setText(nextText)
    }, timeoutDelay)

    return () => clearTimeout(timer)
  }, [isDeleting, phraseIndex, phrases, text])

  return text
}

export default useTypewriter
