import { Link } from 'react-router-dom'
import TrapOfDay from '../components/TrapOfDay'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useEffect, useState } from 'react'
import { listTraps } from '../services/api'
import { Link as RouterLink } from 'react-router-dom'
import type { Trap } from './Traps'

export default function Home() {
  useDocumentTitle('Chess Traps & Tactics')
  // Prefetch traps to improve perceived speed when navigating to Traps
  useEffect(() => { listTraps().catch(() => {}) }, [])
  const [weeklyTrap, setWeeklyTrap] = useState<Trap | null>(null)
  useEffect(() => {
    listTraps().then(ts => {
      if (!ts.length) return
      const idx = Math.floor((Date.now() / (1000*60*60*24*7)) % ts.length)
      setWeeklyTrap(ts[idx])
    }).catch(() => {})
  }, [])
  return (
    <div className="space-y-8">
      <section className="hero p-10">
        <div className="accent-bar" />
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Chess Traps. Stylish Wins.</h1>
        <p className="mt-3 text-neutral-300 max-w-2xl">Premium, bite-sized lessons for players who value skill and style. Learn faster. Play smarter. Look good doing it.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link to="/traps" className="btn btn-primary w-full sm:w-auto" onClick={() => (window as any).plausible?.('cta_learn_trap')}>Learn a Trap</Link>
          <Link to="/playground" className="btn btn-outline w-full sm:w-auto">Open Playground</Link>
          <Link to="/EcomSection" className="btn w-full sm:w-auto">Shop Essentials</Link>
        </div>
      </section>

      <section className="section">
        <div className="card flex items-center gap-3">
          <div className="text-amber-400">★ ★ ★ ★ ★</div>
          <p className="text-neutral-300">Trusted by improving players — sharp content, zero fluff.</p>
        </div>
      </section>

      {weeklyTrap && (
        <section className="section">
          <div className="card flex items-center justify-between gap-3">
            <div>
              <div className="text-sm text-neutral-400">Weekly Challenge</div>
              <div className="text-neutral-200 font-semibold">{weeklyTrap.name}</div>
            </div>
            <RouterLink to={`/traps/${weeklyTrap.id}`} className="btn btn-primary">Try Now</RouterLink>
          </div>
        </section>
      )}

      <TrapOfDay />

    </div>
  )
}
