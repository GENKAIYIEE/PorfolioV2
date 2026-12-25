import { useState, useEffect, useCallback, useRef } from 'react'

export function useScrollProgress(barRef) {
  useEffect(() => {
    let ticking = false
    const updateBar = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = totalHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / totalHeight)) : 0
      if (barRef?.current) {
        barRef.current.style.transform = `scaleX(${ratio})`
      }
      ticking = false
    }

    const handleScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(updateBar)
    }

    updateBar()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [barRef])
}

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '')
  const overrideUntilRef = useRef(0)
  const syncTimerRef = useRef(null)

  const getActiveIdFromScroll = useCallback(() => {
    const existing = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((entry) => Boolean(entry.el))

    if (existing.length === 0) return ''

    const doc = document.documentElement
    if (
      window.scrollY > 100 &&
      window.innerHeight + window.scrollY >= doc.scrollHeight - 24
    ) {
      return existing[existing.length - 1].id
    }

    const triggerY = Math.min(220, Math.max(120, Math.round(window.innerHeight * 0.28)))
    let currentId = existing[0].id

    for (const { id, el } of existing) {
      if (el.getBoundingClientRect().top <= triggerY) {
        currentId = id
      }
    }

    return currentId
  }, [sectionIds])

  const syncActiveSection = useCallback(() => {
    if (Date.now() < overrideUntilRef.current) return
    const nextId = getActiveIdFromScroll()
    if (nextId) {
      setActiveSection((prev) => (prev === nextId ? prev : nextId))
    }
  }, [getActiveIdFromScroll])

  const setOverride = useCallback(
    (id) => {
      setActiveSection(id)
      overrideUntilRef.current = Date.now() + 850
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current)
      syncTimerRef.current = setTimeout(() => {
        overrideUntilRef.current = 0
        syncActiveSection()
      }, 900)
    },
    [syncActiveSection]
  )

  useEffect(() => {
    let rafId = 0
    const onScrollOrResize = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        rafId = 0
        syncActiveSection()
      })
    }

    const clearOverrideOnManualInput = () => {
      if (overrideUntilRef.current > 0) {
        overrideUntilRef.current = 0
        if (syncTimerRef.current) {
          clearTimeout(syncTimerRef.current)
          syncTimerRef.current = null
        }
        onScrollOrResize()
      }
    }

    onScrollOrResize()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    window.addEventListener('wheel', clearOverrideOnManualInput, { passive: true })
    window.addEventListener('touchstart', clearOverrideOnManualInput, { passive: true })

    let observer = null
    const allMounted = () => sectionIds.every((id) => Boolean(document.getElementById(id)))
    if (!allMounted() && typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => {
        syncActiveSection()
        if (allMounted()) {
          observer?.disconnect()
          observer = null
        }
      })
      observer.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('wheel', clearOverrideOnManualInput)
      window.removeEventListener('touchstart', clearOverrideOnManualInput)
      if (observer) observer.disconnect()
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current)
        syncTimerRef.current = null
      }
    }
  }, [sectionIds, syncActiveSection])

  return { activeSection, setOverride }
}
