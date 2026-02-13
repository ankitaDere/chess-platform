import { useEffect, useState } from 'react'
import { listTraps } from '../services/api'
import { Link } from 'react-router-dom'
import type { Trap } from '../pages/Traps'

export default function TrapOfDay() {
  const [trap, setTrap] = useState<Trap | null>(null)
  const [streak, setStreak] = useState<number>(0)
  const [celebrate, setCelebrate] = useState(false)

  useEffect(() => {
    listTraps().then(traps => {
      if (traps.length === 0) return
      const idx = Math.floor((Date.now() / (1000*60*60*24)) % traps.length) // simple daily rotate
      setTrap(traps[idx])
    }).catch(console.error)
  }, [])

  useEffect(() => {
    const keyFor = (d: Date) => d.toISOString().slice(0,10)
    const today = keyFor(new Date())
    const last = localStorage.getItem('mis_last_visit')
    const prev = (() => { const d = new Date(); d.setDate(d.getDate()-1); return keyFor(d) })()
    const currentStreak = parseInt(localStorage.getItem('mis_streak') || '0') || 0
    let nextStreak = currentStreak
    if (last === today) {
      nextStreak = currentStreak
    } else if (last === prev) {
      nextStreak = currentStreak + 1
    } else {
      nextStreak = 1
    }
    localStorage.setItem('mis_last_visit', today)
    localStorage.setItem('mis_streak', String(nextStreak))
    setStreak(nextStreak)

    if ([3,7,14].includes(nextStreak)) {
      setCelebrate(true)
      setTimeout(() => setCelebrate(false), 2500)
      ;(window as any).plausible?.('streak_milestone', { props: { streak: nextStreak } })
    }
  }, [])

  if (!trap) return null

  return (
    <section className="card relative">
      {celebrate && (
        <div className="absolute -top-3 right-3 px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-xs">Streak milestone! 🎉</div>
      )}
      <div className="text-sm text-neutral-400 flex items-center gap-2">
        <span>Trap of the Day</span>
        <span className="px-2 py-0.5 text-xs rounded-full bg-neutral-800 border border-neutral-700">Trending</span>
        {streak > 0 && (
          <span className="px-2 py-0.5 text-xs rounded-full bg-neutral-800 border border-neutral-700">Streak: {streak} day{streak > 1 ? 's' : ''}</span>
        )}
      </div>
      <h2 className="text-2xl font-bold">{trap.name}</h2>
      <p className="text-neutral-300">{trap.shortDescription}</p>
      <Link to={`/traps/${trap.id}`} className="btn mt-4">Open</Link>
    </section>
  )
}
