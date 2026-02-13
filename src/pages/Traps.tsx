import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { listTraps } from '../services/api'
import TrapCard from '../components/TrapCard'
import { useFavorites } from '../hooks/useFavorites'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export type Trap = {
  id: number
  name: string
  level: string
  shortDescription: string
  pgn?: string
  fen?: string
  videoUrl?: string
}

export default function Traps() {
  useDocumentTitle('Browse Traps')
  const [traps, setTraps] = useState<Trap[]>([])
  const [loading, setLoading] = useState(true)
  const { favorites } = useFavorites()
  const [filter, setFilter] = useState<'all' | 'favorites' | 'gambit' | 'mate' | 'italian' | 'sicilian' | 'london'>('all')
  const location = useLocation()

  useEffect(() => {
    listTraps().then(data => {
      setTraps(data)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [])

  // Set initial filter from query string (e.g., /traps?filter=favorites)
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const f = params.get('filter') as typeof filter | null
    if (f && ['all','favorites','gambit','mate','italian','sicilian','london'].includes(f)) {
      setFilter(f)
    }
  }, [location.search])
  const filtered = useMemo(() => {
    if (filter === 'favorites') {
      const set = new Set(favorites)
      return traps.filter(t => set.has(t.id))
    }
    if (filter === 'gambit') {
      return traps.filter(t => `${t.name} ${t.shortDescription}`.toLowerCase().includes('gambit'))
    }
    if (filter === 'mate') {
      return traps.filter(t => `${t.name} ${t.shortDescription}`.toLowerCase().includes('mate'))
    }
    if (filter === 'italian') {
      return traps.filter(t => `${t.name} ${t.shortDescription}`.toLowerCase().includes('italian'))
    }
    if (filter === 'sicilian') {
      return traps.filter(t => `${t.name} ${t.shortDescription}`.toLowerCase().includes('sicilian'))
    }
    if (filter === 'london') {
      return traps.filter(t => `${t.name} ${t.shortDescription}`.toLowerCase().includes('london'))
    }
    return traps
  }, [favorites, filter, traps])

  if (loading) {
    return (
      <div className="grid-cards">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-3 w-24 bg-neutral-800 rounded mb-2" />
            <div className="h-6 w-48 bg-neutral-800 rounded mb-2" />
            <div className="h-4 w-full bg-neutral-800 rounded" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['all','favorites','gambit','mate','italian','sicilian','london'] as const).map(f => (
          <button key={f} className={`btn ${filter===f ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>
      <div className="grid-cards">
        {filtered.map(t => <TrapCard key={t.id} trap={t} />)}
      </div>
    </div>
  )
}
