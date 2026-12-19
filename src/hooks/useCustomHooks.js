import { useState, useEffect, useCallback, useRef } from 'react'

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight
        const pct = totalHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)) : 0
        setProgress(pct)
        ticking = false
      })
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '')
  const lastClickRef = useRef(0)

  const setOverride = useCallback((id) => {
    setActiveSection(id)
    lastClickRef.current = Date.now()
  }, [])

  useEffect(() => {
    const visibleSections = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() - lastClickRef.current < 1000) return

        let updated = false
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio)
            updated = true
          } else {
            visibleSections.delete(entry.target.id)
            updated = true
          }
        })

        if (updated && visibleSections.size > 0) {
          let bestMatch = ''
          let maxRatio = -1
          visibleSections.forEach((ratio, id) => {
            if (ratio > maxRatio) {
              maxRatio = ratio
              bestMatch = id
            }
          })
          if (bestMatch) setActiveSection(bestMatch)
        }
      },
      { rootMargin: '-80px 0px -25% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75] }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return { activeSection, setOverride }
}

export function useTypewriter(words, typingSpeed = 90, deletingSpeed = 50, pauseTime = 2000) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timeout

    const handleType = () => {
      const currentWord = words[wordIndex]

      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1))
        if (text === currentWord) {
          timeout = setTimeout(() => setIsDeleting(true), pauseTime)
        } else {
          timeout = setTimeout(handleType, typingSpeed)
        }
      } else {
        setText(currentWord.substring(0, text.length - 1))
        if (text === '') {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
          timeout = setTimeout(handleType, typingSpeed)
        } else {
          timeout = setTimeout(handleType, deletingSpeed)
        }
      }
    }

    timeout = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed)
    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime])

  return text
}
