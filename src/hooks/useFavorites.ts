import { useEffect, useMemo, useState } from 'react'

const KEY = 'mis_favorites'

function readFavorites(): number[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    if (Array.isArray(arr)) return arr.filter((n) => typeof n === 'number')
    return []
  } catch {
    return []
  }
}

function writeFavorites(ids: number[]) {
  localStorage.setItem(KEY, JSON.stringify(ids))
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>(readFavorites())

  useEffect(() => {
    const handler = () => setFavorites(readFavorites())
    document.addEventListener('mis:favorites', handler)
    return () => document.removeEventListener('mis:favorites', handler)
  }, [])

  const isFavorite = useMemo(() => {
    const set = new Set(favorites)
    return (id: number) => set.has(id)
  }, [favorites])

  const toggleFavorite = (id: number) => {
    const set = new Set(readFavorites())
    if (set.has(id)) {
      set.delete(id)
    } else {
      set.add(id)
    }
    const next = Array.from(set)
    writeFavorites(next)
    document.dispatchEvent(new CustomEvent('mis:favorites'))
  }

  return { favorites, isFavorite, toggleFavorite }
}
