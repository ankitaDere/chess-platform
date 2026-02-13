import { Link } from 'react-router-dom'
import type { Trap } from '../pages/Traps'
import { useFavorites } from '../hooks/useFavorites'

export default function TrapCard({ trap }: { trap: Trap }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(trap.id)
  return (
    <Link to={`/traps/${trap.id}`} className="card hover:border-neutral-700 motion-safe:hover:-translate-y-0.5 transition-transform block relative">
      <button
        aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        className={`absolute right-3 top-3 px-2 py-1 rounded-md text-xs ${fav ? 'bg-[color:var(--gold)] text-neutral-900' : 'bg-neutral-800 text-neutral-300'} hover:bg-neutral-700`}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(trap.id) }}
      >{fav ? '★ Saved' : '☆ Save'}</button>
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-neutral-400">{trap.level}</div>
        <div className="text-xs text-neutral-500">#{trap.id}</div>
      </div>
      <h3 className="text-xl font-bold">{trap.name}</h3>
      <p className="text-neutral-300 mt-1">{trap.shortDescription}</p>
      <div className="text-xs text-neutral-400 mt-3">Tap to open →</div>
    </Link>
  )
}
