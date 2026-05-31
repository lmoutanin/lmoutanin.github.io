import { useEffect, useState } from 'react'

/**
 * Cycles through words with a typewriter + delete effect.
 * Pass words as a stable constant (outside component) to avoid re-triggering.
 * @param {string[]} words
 * @param {number} speed ms per character
 * @param {number} pause ms at full word before deleting
 */
const useTypewriter = (words = [], speed = 80, pause = 2000) => {
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!words.length) return
    const word = words[wordIdx]
    const delay = !deleting && charIdx === word.length ? pause : deleting ? speed / 2 : speed

    const id = setTimeout(() => {
      if (!deleting && charIdx < word.length) {
        setCharIdx((c) => c + 1)
      } else if (!deleting && charIdx === word.length) {
        setDeleting(true)
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1)
      } else {
        setDeleting(false)
        setWordIdx((i) => (i + 1) % words.length)
      }
    }, delay)

    return () => clearTimeout(id)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return words[wordIdx]?.slice(0, charIdx) ?? ''
}

export default useTypewriter
