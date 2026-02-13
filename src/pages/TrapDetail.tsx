import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getTrap } from '../services/api'
import type { Trap } from './Traps'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Chess } from 'chess.js'

export default function TrapDetail() {
  const { id } = useParams()
  const [trap, setTrap] = useState<Trap | null>(null)
  const [copied, setCopied] = useState(false)
  const [shared, setShared] = useState(false)
  const [answered, setAnswered] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    getTrap(Number(id)).then(setTrap).catch(console.error)
  }, [id])

  // Load quiz state when trap id changes
  useEffect(() => {
    if (trap?.id != null) {
      const key = `mis_quiz_${trap.id}`
      setAnswered(localStorage.getItem(key))
    } else {
      setAnswered(null)
    }
  }, [trap?.id])

  // Ensure hooks are called consistently on every render
  useDocumentTitle(trap?.name ?? '')
  if (!trap) return <div>Loading...</div>

  const track = (event: string, props?: Record<string, unknown>) => {
    (window as any).plausible?.(event, props ? { props } : undefined)
  }

  const fenForPlayground = (() => {
    if (trap?.fen) return trap.fen as string
    if (trap?.pgn) {
      try {
        const game = new Chess()
        game.loadPgn(trap.pgn)
        return game.fen()
      } catch {}
    }
    return ''
  })()

  const quizKey = `mis_quiz_${trap.id}`
  const isGambit = `${trap.name} ${trap.shortDescription}`.toLowerCase().includes('gambit')

  return (
    <div className="card space-y-3">
      <h2 className="text-2xl md:text-3xl font-bold">{trap.name}</h2>
      <div className="flex items-center gap-2">
        <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300">Level: {trap.level}</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 border border-neutral-700 text-neutral-300">Time: ~2 min</span>
      </div>
      <p className="text-neutral-300">{trap.shortDescription}</p>
      {trap.pgn && (
        <div className="text-xs text-neutral-300 break-words"><span className="font-semibold">PGN:</span> {trap.pgn}</div>
      )}
      {fenForPlayground && (
        <Link to={`/playground?fen=${encodeURIComponent(fenForPlayground)}`} className="btn w-full sm:w-auto" onClick={() => track('trap_open_playground', { id: trap.id, name: trap.name })}>Open in Playground</Link>
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        {trap.videoUrl && (
          <a href={trap.videoUrl} target="_blank" rel="noreferrer" className="btn w-full sm:w-auto" onClick={() => track('trap_watch_reel', { id: trap.id, name: trap.name })}>Watch Reel</a>
        )}
        {trap.pgn && (
          <button className="btn w-full sm:w-auto" onClick={() => {
            navigator.clipboard.writeText(trap.pgn || '')
              .then(() => { setCopied(true); track('trap_copy_pgn', { id: trap.id, name: trap.name }); setTimeout(() => setCopied(false), 1500) })
              .catch(console.error)
          }}>{copied ? 'Copied!' : 'Copy PGN'}</button>
        )}
        <button className="btn w-full sm:w-auto" onClick={() => {
          const url = window.location.href
          if (navigator.share) {
            navigator.share({ title: trap.name, text: trap.shortDescription, url })
              .then(() => { setShared(true); track('trap_share', { id: trap.id, name: trap.name }); setTimeout(() => setShared(false), 1500) })
              .catch(() => {})
          } else {
            navigator.clipboard.writeText(url).then(() => { setShared(true); track('trap_share', { id: trap.id, name: trap.name }); setTimeout(() => setShared(false), 1500) })
          }
        }}>{shared ? 'Link Copied!' : 'Share'}</button>
      </div>

      {/* Mini Quiz: Is this a gambit? */}
      <div className="mt-2">
        <div className="text-sm text-neutral-400 mb-2">Quick check: Is this a gambit?</div>
        {!answered ? (
          <div className="flex flex-col sm:flex-row gap-2">
            <button className="btn w-full sm:w-auto" onClick={() => { const res = isGambit ? 'correct' : 'incorrect'; setAnswered(res); localStorage.setItem(quizKey, res); track('trap_quiz_answer', { id: trap.id, name: trap.name, res }) }}>Yes</button>
            <button className="btn w-full sm:w-auto" onClick={() => { const res = !isGambit ? 'correct' : 'incorrect'; setAnswered(res); localStorage.setItem(quizKey, res); track('trap_quiz_answer', { id: trap.id, name: trap.name, res }) }}>No</button>
          </div>
        ) : (
          <div className="text-sm text-neutral-300">
            {answered === 'correct' ? 'Correct! 🎉' : 'Not quite — review the idea and try again.'}
            <button className="btn btn-outline ml-2" onClick={() => { localStorage.removeItem(quizKey); setAnswered(null); }}>Reset</button>
          </div>
        )}
      </div>

      {/* Inline recommended tools (curated) */}
      <div className="mt-4">
        <div className="text-sm text-neutral-400 mb-2">Recommended tools</div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              id: 1,
              name: 'High-Quality Wooden Chess Set',
              imageUrl: 'https://m.media-amazon.com/images/I/71RuPy2YOwL._SL1500_.jpg',
              affiliateLink: 'https://amzn.to/461XiC7'
            },
            {
              id: 4,
              name: 'Digital Chess Clock',
              imageUrl: 'https://m.media-amazon.com/images/I/51XjFTt7UsL._SL1000_.jpg',
              affiliateLink: 'https://amzn.to/3ZwkODA'
            }
          ].map(p => {
            let url = p.affiliateLink
            try {
              const u = new URL(p.affiliateLink)
              u.searchParams.set('utm_source', 'mateinstyle.com')
              u.searchParams.set('utm_medium', 'trap_detail_inline')
              u.searchParams.set('utm_campaign', 'launch')
              url = u.toString()
            } catch {}
            return (
              <div key={p.id} className="bg-gray-700 rounded-lg overflow-hidden shadow-lg">
                <img src={p.imageUrl} alt={p.name} className="w-full h-36 object-cover" loading="lazy" />
                <div className="p-3 space-y-2">
                  <div className="text-sm font-semibold">{p.name}</div>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full" onClick={() => track('affiliate_click', { name: p.name, id: p.id })}>View on Amazon</a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
