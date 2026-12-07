import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key.split('|')
    const update = () => {
      const marker = window.innerHeight * 0.35
      let current = sectionIds[0]
      let closestTop = -Infinity
      let lastId = sectionIds[0]
      let lastTop = -Infinity
      for (const id of sectionIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top === undefined) continue
        if (top <= marker && top > closestTop) {
          closestTop = top
          current = id
        }
        if (top > lastTop) {
          lastTop = top
          lastId = id
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? lastId : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return active
}
